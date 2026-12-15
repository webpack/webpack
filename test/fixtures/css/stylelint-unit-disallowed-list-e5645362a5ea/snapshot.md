## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-parenthesis[11,12] ident[12,22] colon[22,23] whitespace[23,24] dimension[24,31|24,28|28,31]integer right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,52] colon[52,53] whitespace[53,54] ident[54,59] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="media" name[1,6] block[33,64]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: SimpleBlock[11,32] value="("
      value[0]: Ident[12,22] value="resolution"
      value[1]: Colon[22,23] value=":"
      value[2]: Whitespace[23,24] value=" "
      value[3]: Dimension[24,31] name="dpi" value=-300 integer name[28,31] value[24,28]
    prelude[4]: Whitespace[32,33] value=" "
    rules: QualifiedRule[35,62] block[40,62]
      prelude[0]: Ident[35,39] value="body"
      prelude[1]: Whitespace[39,40] value=" "
      declarations: Declaration[42,59] name="background" name[42,52] value[54,59]
        value: Ident[54,59] value="green"
```

## prints {"mode":"beautify"}: code

```
@media not (resolution: -300dpi) {
  body {
    background: green;
  }
}

```

## prints {"mode":"minify"}: code

```
@media not (resolution:-300dpi){body{background:green}}
```

## prints {"mode":"copy"}: code

```
@media not (resolution: -300dpi) { body { background: green; } }
```
