## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,14] whitespace[14,15] delim[15,16] whitespace[16,17] dimension[17,23|17,21|21,23]integer right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] ident[34,44] colon[44,45] whitespace[45,46] ident[46,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: AtRule[0,56] name="media" name[1,6] block[25,56]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,14] value="height"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Delim[15,16] value=">"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Dimension[17,23] name="px" value=-100 integer name[21,23] value[17,21]
    prelude[2]: Whitespace[24,25] value=" "
    rules: QualifiedRule[27,54] block[32,54]
      prelude[0]: Ident[27,31] value="body"
      prelude[1]: Whitespace[31,32] value=" "
      declarations: Declaration[34,51] name="background" name[34,44] value[46,51]
        value: Ident[46,51] value="green"
```

## prints {"mode":"beautify"}: code

```
@media (height > -100px) {
  body {
    background: green;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (height>-100px){body{background:green}}
```

## prints {"mode":"copy"}: code

```
@media (height > -100px) { body { background: green; } }
```
