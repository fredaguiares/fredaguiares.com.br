# /q · endereços curtos que medem a origem

Cada peça impressa ou gift leva um endereço próprio. Ele abre o Mapa com `?ref=<código>`, e o GoatCounter conta o acesso com essa origem.

| Código | Peça |
|---|---|
| `cartao` | Cartão de visita 88×48 (QR do verso) |
| `carimbo` | Próximas levas de carimbo |
| `g01`–`g12` | Gifts, por NFC ou QR |

Não rastreado: o carimbo de 30 mm de dez/2026 aponta direto para `/mapadamemoria/`. Os acessos dele aparecem sem origem.

Código novo (ex.: `p01` num poste) funciona sozinho: o `404.html` leva qualquer `/q/<código>` ao Mapa com `ref=<código>`. Crie a pasta quando quiser deixá-lo fixo. Nunca apague um código que já foi impresso.
