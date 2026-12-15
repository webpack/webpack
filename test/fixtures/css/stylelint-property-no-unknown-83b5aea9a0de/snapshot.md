## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] at-keyword[27,33|28,33] whitespace[33,34] left-parenthesis[34,35] ident[35,44] colon[44,45] whitespace[45,46] dimension[46,50|46,48|48,50]integer right-parenthesis[50,51] whitespace[51,52] left-curly-bracket[52,53] whitespace[53,54] ident[54,57] colon[57,58] whitespace[58,59] number[59,60]integer semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] whitespace[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="supports" name[1,9] block[25,65]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    prelude[2]: Whitespace[24,25] value=" "
    rules: AtRule[27,63] name="media" name[28,33] block[52,63]
      prelude[0]: Whitespace[33,34] value=" "
      prelude[1]: SimpleBlock[34,51] value="("
        value[0]: Ident[35,44] value="min-width"
        value[1]: Colon[44,45] value=":"
        value[2]: Whitespace[45,46] value=" "
        value[3]: Dimension[46,50] name="px" value=10 integer name[48,50] value[46,48]
      prelude[2]: Whitespace[51,52] value=" "
      declarations: Declaration[54,60] name="foo" name[54,57] value[59,60]
        value: Number[59,60] value=1 integer value[59,60]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  @media (min-width: 10px) {
    foo: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){@media (width>=10px){foo:1}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid) { @media (min-width: 10px) { foo: 1; } }
```
