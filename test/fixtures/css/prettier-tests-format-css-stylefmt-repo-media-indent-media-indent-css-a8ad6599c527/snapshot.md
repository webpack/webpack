## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,11] at-keyword[11,17|12,17] left-parenthesis[17,18] ident[18,27] colon[27,28] dimension[28,34|28,32|32,34]integer right-parenthesis[34,35] whitespace[35,40] left-curly-bracket[40,41] whitespace[41,50] ident[50,57] colon[57,58] whitespace[58,59] ident[59,63] semicolon[63,64] whitespace[64,75] right-curly-bracket[75,76] whitespace[76,85] right-curly-bracket[85,86] whitespace[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,86] block[5,86]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: AtRule[11,76] name="media" name[12,17] block[40,76]
      prelude[0]: SimpleBlock[17,35] value="("
        value[0]: Ident[18,27] value="max-width"
        value[1]: Colon[27,28] value=":"
        value[2]: Dimension[28,34] name="px" value=1000 integer name[32,34] value[28,32]
      prelude[1]: Whitespace[35,40] value="\n    "
      declarations: Declaration[50,63] name="display" name[50,57] value[59,63]
        value: Ident[59,63] value="none"
```

## prints {"mode":"beautify"}: code

```
.foo {
  @media (max-width: 1000px) {
    display: none;
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{@media (width<=1000px){display:none}}
```

## prints {"mode":"copy"}: code

```
.foo {
    @media(max-width:1000px)
    {
        display: none;
          }
        }

```
