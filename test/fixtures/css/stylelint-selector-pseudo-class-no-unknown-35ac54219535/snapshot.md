## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,15] comma[15,16] whitespace[16,17] ident[17,22] colon[22,23] ident[23,39] whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[40,42]
    prelude[0]: Ident[0,5] value="meter"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Ident[6,15] value="low-value"
    prelude[3]: Comma[15,16] value=","
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: Ident[17,22] value="meter"
    prelude[6]: Colon[22,23] value=":"
    prelude[7]: Ident[23,39] value="suboptimal-value"
    prelude[8]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
meter:low-value,
meter:suboptimal-value {
}

```

## prints {"mode":"copy"}: code

```
meter:low-value, meter:suboptimal-value {}
```
