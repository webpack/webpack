## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-parenthesis[11,12] ident[12,26] colon[26,27] whitespace[27,28] dimension[28,35|28,32|32,35]integer right-parenthesis[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,56] colon[56,57] whitespace[57,58] ident[58,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: AtRule[0,68] name="media" name[1,6] block[37,68]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: SimpleBlock[11,36] value="("
      value[0]: Ident[12,26] value="max-resolution"
      value[1]: Colon[26,27] value=":"
      value[2]: Whitespace[27,28] value=" "
      value[3]: Dimension[28,35] name="dpi" value=-300 integer name[32,35] value[28,32]
    prelude[4]: Whitespace[36,37] value=" "
    rules: QualifiedRule[39,66] block[44,66]
      prelude[0]: Ident[39,43] value="body"
      prelude[1]: Whitespace[43,44] value=" "
      declarations: Declaration[46,63] name="background" name[46,56] value[58,63]
        value: Ident[58,63] value="green"
```

## prints {"mode":"beautify"}: code

```
@media not (max-resolution: -300dpi) {
  body {
    background: green;
  }
}

```

## prints {"mode":"minify"}: code

```
@media not (resolution<=-300dpi){body{background:green}}
```

## prints {"mode":"copy"}: code

```
@media not (max-resolution: -300dpi) { body { background: green; } }
```
