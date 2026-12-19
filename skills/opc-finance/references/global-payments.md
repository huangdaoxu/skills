# Direct payments, resellers and payouts

> last_verified: 2026-12-19 · review_by: 2027-03-19 · scope: outside mainland China
> A checklist, not professional advice. Rules and numbers change: verify at the linked official pages before quoting anything here.

## Direct Stripe payments

- Applies when: the founder plans to sell directly with Stripe Payments.
- Check: verify support for the seller's actual country or region. Compare who acts as merchant of record, handles disputes, answers transaction questions and covers indirect tax under the proposed setup.
- Verify at: [Stripe availability](https://stripe.com/global) · [Stripe direct and managed payment comparison](https://docs.stripe.com/payments/managed-payments)
- As of 2026-12-19: Stripe lists Hong Kong as a supported business location. Mainland China is absent from the list.
- Ask a professional: which obligations follow from the business appearing as seller in each market?

## A merchant of record for digital products

- Applies when: comparing a reseller route such as Stripe Managed Payments or Paddle against direct sales.
- Check: verify eligibility for the seller, product category, checkout integration and buyer location. Compare the named seller, support duties, tax exceptions, subscription handling and access to payout records under the actual agreement.
- Verify at: [Stripe eligibility](https://docs.stripe.com/payments/managed-payments/eligibility) · [Stripe coverage exceptions](https://docs.stripe.com/payments/managed-payments/tax-compliance) · [Paddle's reseller role](https://www.paddle.com/help/start/intro-to-paddle/how-paddle-is-able-to-take-on-your-vat-and-tax-responsibilities)
- As of 2026-12-19: Stripe Managed Payments lists Hong Kong among eligible seller locations and omits mainland China. It covers eligible digital products through Checkout Sessions or Payment Links. Stripe lists China among restricted customer countries.
- Ask a professional: which sales fall outside the agreement? Check [entity and tax questions](./global-entity-and-tax.md) for the adviser handoff.

## Paddle seller and product eligibility

- Applies when: a founder is considering Paddle for a particular product or customer group.
- Check: compare the supplier's operating location and the buyer's location with Paddle's restrictions. Match the actual offering, including services delivered alongside software, to the acceptable use policy. Record any unresolved category before assuming the checkout is available.
- Verify at: [Paddle supported countries](https://www.paddle.com/help/legal/sanctions/which-countries-are-supported-by-paddle) · [Paddle acceptable use policy](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle/)

## Other merchant-of-record options

- Applies when: comparing Polar or Creem with another route for the same product and customer mix.
- Check: for Polar, compare buyer availability with seller payout countries. For Creem, check merchant eligibility, product restrictions and deductions under the current terms. Price the same sample order. Ask Creem to confirm the seller's country and fees retained on a refund if the agreement is silent. Keep both open until confirmed.
- Verify at: [Polar buyer and payout countries](https://polar.sh/docs/merchant-of-record/supported-countries) · [Creem merchant terms](https://www.creem.io/terms) · [Creem pricing](https://www.creem.io/pricing)

## Lemon Squeezy migration

- Applies when: a store uses Lemon Squeezy or an older plan names it as the intended checkout.
- Check: inventory subscriptions, renewals, order history and customer exports. Confirm the receiving provider accepts the business and which subscriptions can transfer. Plan how to prevent missed access or overlapping renewals.
- Verify at: [Lemon Squeezy shutdown announcement](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy)
- As of 2026-12-19: new store sign-ups are closed. Lemon Squeezy says payment processing stops on 2027-03-31.
- Ask a professional: what permission or notice is needed before transferring records or changing the seller?

## Store-billed subscription increases

- Applies when: the App Store or Google Play bills existing subscribers and a price increase is proposed.
- Check: for each region and subscriber group, verify whether the old price stays in force, notice suffices or subscribers must opt in. Check when access ends if required consent is missing. Model those expirations or cancellations separately from renewals at the new price.
- Verify at: [Apple subscription pricing](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions) · [Google Play subscription price changes](https://support.google.com/googleplay/android-developer/answer/12154973?hl=en)

## Stripe payout reports

- Applies when: tracing a Stripe payment to a bank deposit.
- Check: for automatic payouts use the payout reconciliation report. For manual payouts use the Balance report and each payout's ID. Check connected accounts by their own payout settings. Compare the date the balance changed with the actual bank date.
- Verify at: [Stripe payout reconciliation](https://docs.stripe.com/reports/payout-reconciliation) · [Stripe balance report](https://docs.stripe.com/reports/balance)

## Paddle payout reports

- Applies when: a Paddle remittance differs from transaction totals.
- Check: select the remittance reference. Sum `balance_movement_in_balance_currency` across its report rows. Compare with the remittance advice, then the bank. Inspect fees, taxes, adjustments and currency conversion before treating the difference as unexplained.
- Verify at: [Paddle payout reconciliation reports](https://developer.paddle.com/build/reports/payout-reconciliation/)
