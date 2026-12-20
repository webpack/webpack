## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-parenthesis[11,12] ident[12,22] colon[22,23] whitespace[23,24] dimension[24,31|24,28|28,31]integer right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[33,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: SimpleBlock[11,32] value="("
      value[0]: Ident[12,22] value="resolution"
      value[1]: Colon[22,23] value=":"
      value[2]: Whitespace[23,24] value=" "
      value[3]: Dimension[24,31] name="dpi" value=-300 integer name[28,31] value[24,28]
    prelude[4]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
@media not (resolution: -300dpi) {
}

```

## prints {"mode":"copy"}: code

```
@media not (resolution: -300dpi) {}
```
