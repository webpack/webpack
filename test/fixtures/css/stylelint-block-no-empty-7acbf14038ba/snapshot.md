## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] comment[13,24|15,22|13,15]/* comma[24,25] whitespace[25,26] ident[26,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[33,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Comma[24,25] value=","
    prelude[4]: Whitespace[25,26] value=" "
    prelude[5]: Ident[26,32] value="screen"
    prelude[6]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print /*comment*/, screen {
}

```

## prints {"mode":"copy"}: code

```
@media print /*comment*/, screen {}
```
