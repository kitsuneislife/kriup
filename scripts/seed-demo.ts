// Demo accounts with a small story behind them, to show the product running locally
// (`pnpm db:seed`). Data goes through the same services the app uses, on the development
// database, with the simulated payment gateway. Running it again only prints the logins.

import { eq } from 'drizzle-orm';
import { register } from '../src/lib/server/auth/accounts';
import type { Ctx } from '../src/lib/server/context';
import { user } from '../src/lib/server/db/schema';
import { memoryMailer } from '../src/lib/server/email/mailer';
import { simulatedGateway } from '../src/lib/server/payment/simulated';
import { createProduct } from '../src/lib/server/services/catalog';
import { inviteCoproducer } from '../src/lib/server/services/coproduction';
import { requestPayout } from '../src/lib/server/services/money';
import { requestRefund } from '../src/lib/server/services/refunds';
import { openTicket } from '../src/lib/server/services/support';
import {
	brand,
	buy,
	db,
	publishedProduct,
	releaseSalesOf
} from '../src/lib/server/services/testing';

const DEMO_PASSWORD = 'kriup1234';

const people = {
	producer: { name: 'Paulo Lima', email: 'produtor@kriup.test', role: 'produtor' },
	student: { name: 'Bia Rocha', email: 'aluno@kriup.test', role: 'aluno' },
	coproducer: { name: 'Carla Dias', email: 'coprodutor@kriup.test', role: 'coprodutor' },
	support: { name: 'Sônia Dias', email: 'suporte@kriup.test', role: 'suporte' }
} as const;

const appUrl = process.env.APP_URL ?? 'http://localhost:5173';
const ctx: Ctx = {
	db,
	appUrl,
	payments: simulatedGateway({
		appUrl,
		webhookToken: process.env.PAYMENT_WEBHOOK_TOKEN ?? 'dev-webhook-token'
	}),
	mail: memoryMailer()
};

async function seed() {
	const ids = {} as Record<keyof typeof people, string>;
	for (const [key, p] of Object.entries(people) as [
		keyof typeof people,
		(typeof people)[keyof typeof people]
	][]) {
		ids[key] = await register(ctx, { name: p.name, email: p.email, password: DEMO_PASSWORD });
	}
	await db.update(user).set({ platformRole: 'support' }).where(eq(user.id, ids.support));

	// A published course with two sales: one already asked for a refund, the other opened a ticket.
	const { productId, offerId } = await publishedProduct(
		ctx,
		ids.producer,
		29_700,
		'Pão de fermentação natural'
	);
	const refundedOrderId = await buy(ctx, offerId, people.student.email);
	const keptOrderId = await buy(ctx, offerId, people.student.email);
	await requestRefund(ctx, ids.student, {
		orderId: refundedOrderId,
		reason: 'Comprei duas vezes por engano.'
	});
	await openTicket(ctx, ids.student, {
		orderId: keptOrderId,
		subject: 'Dúvida sobre o levain',
		body: 'Meu fermento não cresceu no terceiro dia. É normal?'
	});
	await inviteCoproducer(ctx, ids.producer, {
		productId,
		email: people.coproducer.email,
		name: people.coproducer.name,
		percentBp: 2_000,
		durationDays: 90
	});

	// A draft still in the studio, to show the guided creation and the editor.
	await createProduct(ctx, ids.producer, {
		templateSlug: 'mentorship',
		name: 'Mentoria de padaria artesanal',
		audience: 'quem quer abrir uma micropadaria',
		priceCents: 89_000,
		brand
	});

	// Released money and a payout waiting for support review.
	await releaseSalesOf(ids.producer);
	await requestPayout(ctx, ids.producer, 10_000);
}

try {
	const [existing] = await db
		.select({ id: user.id })
		.from(user)
		.where(eq(user.email, people.producer.email));
	if (existing) console.info('Demo accounts already exist; nothing changed.');
	else {
		await seed();
		console.info('Demo accounts created.');
	}
	console.info(`\nSenha de todas: ${DEMO_PASSWORD}`);
	for (const p of Object.values(people)) console.info(`  ${p.role.padEnd(11)} ${p.email}`);
	console.info(`\nEntre em ${appUrl}/login`);
} finally {
	await db.$client.end();
}
