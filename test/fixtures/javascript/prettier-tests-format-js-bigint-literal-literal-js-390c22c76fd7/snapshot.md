## tokenizes: tokens

```
num[0,4]=100n num[5,25]=9223372036854775807n num[26,34]=7450n num[35,43]=7450n num[44,53]=16773411n num[54,63]=16773411n num[64,76]=349n num[77,89]=349n num[90,98]=200000n num[99,111]=10n num[112,124]=127n end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: Literal[0,4] value=100n raw="100n"
  body[1]: ExpressionStatement[5,25]
    expression: Literal[5,25] value=9223372036854775807n raw="9223372036854775807n"
  body[2]: ExpressionStatement[26,34]
    expression: Literal[26,34] value=7450n raw="0o16432n"
  body[3]: ExpressionStatement[35,43]
    expression: Literal[35,43] value=7450n raw="0O16432n"
  body[4]: ExpressionStatement[44,53]
    expression: Literal[44,53] value=16773411n raw="0xFFF123n"
  body[5]: ExpressionStatement[54,63]
    expression: Literal[54,63] value=16773411n raw="0XFFF123n"
  body[6]: ExpressionStatement[64,76]
    expression: Literal[64,76] value=349n raw="0b101011101n"
  body[7]: ExpressionStatement[77,89]
    expression: Literal[77,89] value=349n raw="0B101011101n"
  body[8]: ExpressionStatement[90,98]
    expression: Literal[90,98] value=200000n raw="200_000n"
  body[9]: ExpressionStatement[99,111]
    expression: Literal[99,111] value=10n raw="0x0000_000An"
  body[10]: ExpressionStatement[112,124]
    expression: Literal[112,124] value=127n raw="0b0111_1111n"
```

## prints {"mode":"beautify"}: code

```
100n;
9223372036854775807n;
0o16432n;
0O16432n;
0xFFF123n;
0XFFF123n;
0b101011101n;
0B101011101n;
200000n;
0x0000000An;
0b01111111n;
```

## prints {"mode":"minify"}: code

```
100n;9223372036854775807n;0o16432n;0O16432n;0xFFF123n;0XFFF123n;0b101011101n;0B101011101n;200000n;0x0000000An;0b01111111n;
```

## prints {"mode":"copy"}: code

```
100n
9223372036854775807n
0o16432n
0O16432n
0xFFF123n
0XFFF123n
0b101011101n
0B101011101n
200_000n
0x0000_000An
0b0111_1111n

```
