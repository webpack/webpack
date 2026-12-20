## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,24|18,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] ident[26,29] comment[29,33|31,31|29,31]/* left-parenthesis[33,34] ident[34,43] colon[43,44] dimension[44,50|44,48|48,50]integer right-parenthesis[50,51] left-curly-bracket[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,59] colon[59,60] ident[60,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="media" name[1,6] block[51,65]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,24] name="px" value=1200 integer name[22,24] value[18,22]
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,29] value="and"
    prelude[4]: SimpleBlock[33,51] value="("
      value[0]: Ident[34,43] value="max-width"
      value[1]: Colon[43,44] value=":"
      value[2]: Dimension[44,50] name="px" value=2000 integer name[48,50] value[44,48]
    rules: QualifiedRule[52,64] block[53,64]
      prelude: Ident[52,53] value="a"
      declarations: Declaration[54,63] name="color" name[54,59] value[60,63]
        value: Ident[60,63] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1200px) and/**/(max-width: 2000px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1200px) and/**/(width<=2000px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (min-width:1200px) and/**/(max-width:2000px){a{color:red}}
```
