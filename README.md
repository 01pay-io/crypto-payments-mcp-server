[![MCP server for crypto payments by 01Pay](.github/banner.png)](https://01pay.io)

# MCP server for crypto payments

Let Claude, Cursor or any other MCP client take crypto payments through your 01Pay account. Ask the assistant for a payment link in plain words; it creates one and later checks whether it was paid. One file over stdio, no dependencies, Node 18.17+.

[Download](https://github.com/01pay-io/crypto-payments-mcp-server/releases/latest) · [API reference](https://app.01pay.io/docs) · [Create an account](https://app.01pay.io/?lang=en#register) · [01pay.io](https://01pay.io)

## Install

Download [`server.mjs`](server.mjs) and add it to the config of your MCP client:

```json
{
  "mcpServers": {
    "01pay": {
      "command": "node",
      "args": ["/path/to/server.mjs"],
      "env": { "ONEPAY_API_KEY": "01p_test_…", "ONEPAY_URL": "https://app.01pay.io" }
    }
  }
}
```

Then ask: "Make a payment link for 25 dollars, order A-1001" or "Has order A-1001 been paid?"

## Tools

| Tool | What it does |
|---|---|
| `list_coins` | Coins, networks and minimum amounts |
| `create_checkout` | A payment page where the customer picks the coin. The price may be in dollars or in another currency |
| `get_checkout` | Status of a payment page |
| `create_invoice` | An invoice in a chosen coin, with an address |
| `get_invoice` | Status of an invoice |
| `list_invoices` | Search by order number or status |
| `get_balance` | Balance of the account |
| `list_payout_addresses`, `create_payout`, `get_payout` | Withdrawals, off by default |

## Safety

An agent reads text written by other people and can be talked into things, so the server limits what it can do:

- Withdrawal tools appear only with `ONEPAY_MCP_ALLOW_PAYOUTS=1` **and** a key that has the "Withdraw" permission.
- Even then money goes only to addresses you saved in the dashboard, within your daily limit.
- Give the agent a key with the fewest permissions it needs. Creating and reading invoices is enough to sell.
- The API key never appears in the output of a tool.

## Coins and minimum amounts

| Coin | Network | Invoices from |
|---|---|---|
| USDT, USDC | Polygon | $1 |
| USDT, USDC, BNB | BNB Smart Chain | $2 |
| USDT, USDC, SOL | Solana | $2 |
| USDC, ETH | Base | $1 / $2 |
| USDT | TRON (TRC-20) | $10 |
| BTC | Bitcoin Lightning | $1 |
| BTC | Bitcoin | $20 |
| LTC, DOGE, BCH, DASH | own networks | $5 |
| ETH | Ethereum | $20 |

The [full list](https://01pay.io/accept/) has more than 30 coins on 24 networks. `GET /v1/coins` returns the ones that are available now.

## FAQ

### Which clients does it work with?

Any client that supports MCP over stdio, for example Claude Desktop, Claude Code and Cursor.

### Can the agent spend my money?

Not by default. There are no withdrawal tools until you turn them on yourself.

### Can I try it without real money?

Yes. Use a test key (`01p_test_…`): test payments move no money.

### How much does 01Pay cost?

The server is free. The fee is 0.4% of each credited payment, with no monthly cost. See [pricing](https://01pay.io/pricing/).

## Help

Bugs and ideas: open an issue, without API keys and customer data. Your account or a payment: [support@01pay.io](mailto:support@01pay.io). Vulnerabilities: see [SECURITY.md](SECURITY.md).

## More from 01Pay

- Shops: [WooCommerce](https://github.com/01pay-io/woocommerce-crypto-payment-gateway) · [PrestaShop](https://github.com/01pay-io/prestashop-crypto-payment-gateway) · [Magento 2](https://github.com/01pay-io/magento-2-crypto-payment-gateway) · [OpenCart](https://github.com/01pay-io/opencart-crypto-payment-gateway) · [Easy Digital Downloads](https://github.com/01pay-io/easy-digital-downloads-crypto-payment-gateway) · [Paid Memberships Pro](https://github.com/01pay-io/paid-memberships-pro-crypto-payment-gateway)
- Hosting billing: [WHMCS](https://github.com/01pay-io/whmcs-crypto-payment-gateway) · [Blesta](https://github.com/01pay-io/blesta-crypto-payment-gateway) · [WISECP](https://github.com/01pay-io/wisecp-crypto-payment-gateway) · [FOSSBilling](https://github.com/01pay-io/fossbilling-crypto-payment-gateway) · [Paymenter](https://github.com/01pay-io/paymenter-crypto-payment-gateway)
- Forums and game servers: [XenForo](https://github.com/01pay-io/xenforo-crypto-payment-gateway) · [Invision Community](https://github.com/01pay-io/invision-community-crypto-payment-gateway) · [Azuriom](https://github.com/01pay-io/azuriom-crypto-payment-gateway)
- SDKs: [Node.js and TypeScript](https://github.com/01pay-io/crypto-payment-gateway-nodejs) · [Python](https://github.com/01pay-io/crypto-payment-gateway-python) · [PHP](https://github.com/01pay-io/crypto-payment-gateway-php) · [Laravel](https://github.com/01pay-io/crypto-payment-gateway-laravel) · [Go](https://github.com/01pay-io/crypto-payment-gateway-go) · [C# and .NET](https://github.com/01pay-io/crypto-payment-gateway-dotnet) · [Java and Kotlin](https://github.com/01pay-io/crypto-payment-gateway-java) · [Ruby](https://github.com/01pay-io/crypto-payment-gateway-ruby)
- Telegram bots: [Python](https://github.com/01pay-io/telegram-crypto-payments-python) · [Node.js](https://github.com/01pay-io/telegram-crypto-payments-nodejs)
- [MCP server for AI agents](https://github.com/01pay-io/crypto-payments-mcp-server) · [Postman collection](https://github.com/01pay-io/crypto-payment-api-postman)

## License

[MIT](LICENSE). Made by [01Pay](https://01pay.io).
