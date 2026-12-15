## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] at-keyword[27,33|28,33] whitespace[33,34] left-parenthesis[34,35] ident[35,44] colon[44,45] whitespace[45,46] dimension[46,50|46,48|48,50]integer right-parenthesis[50,51] whitespace[51,52] left-curly-bracket[52,53] whitespace[53,54] ident[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,61] colon[61,62] whitespace[62,63] number[63,64]integer semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] whitespace[67,68] right-curly-bracket[68,69] whitespace[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: AtRule[0,71] name="supports" name[1,9] block[25,71]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    prelude[2]: Whitespace[24,25] value=" "
    rules: AtRule[27,69] name="media" name[28,33] block[52,69]
      prelude[0]: Whitespace[33,34] value=" "
      prelude[1]: SimpleBlock[34,51] value="("
        value[0]: Ident[35,44] value="min-width"
        value[1]: Colon[44,45] value=":"
        value[2]: Whitespace[45,46] value=" "
        value[3]: Dimension[46,50] name="px" value=10 integer name[48,50] value[46,48]
      prelude[2]: Whitespace[51,52] value=" "
      rules: QualifiedRule[54,67] block[56,67]
        prelude[0]: Ident[54,55] value="a"
        prelude[1]: Whitespace[55,56] value=" "
        declarations: Declaration[58,64] name="foo" name[58,61] value[63,64]
          value: Number[63,64] value=1 integer value[63,64]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  @media (min-width: 10px) {
    a {
      foo: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){@media (width>=10px){a{foo:1}}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid) { @media (min-width: 10px) { a { foo: 1; } } }
```
