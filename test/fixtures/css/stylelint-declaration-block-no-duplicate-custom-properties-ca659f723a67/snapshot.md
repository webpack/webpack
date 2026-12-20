## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] at-keyword[29,35|30,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,55] colon[55,56] whitespace[56,57] ident[57,63] semicolon[63,64] whitespace[64,65] delim[65,66] colon[66,67] colon[67,68] ident[68,74] whitespace[74,75] left-curly-bracket[75,76] whitespace[76,77] ident[77,94] colon[94,95] whitespace[95,96] ident[96,101] semicolon[101,102] whitespace[102,103] right-curly-bracket[103,104] whitespace[104,105] right-curly-bracket[105,106] whitespace[106,107] right-curly-bracket[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules: QualifiedRule[0,108] block[2,108]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="--custom-property" name[4,21] value[23,27]
      value: Ident[23,27] value="pink"
    rules: AtRule[29,106] name="media" name[30,35] block[36,106]
      prelude: Whitespace[35,36] value=" "
      declarations: Declaration[38,63] name="--custom-property" name[38,55] value[57,63]
        value: Ident[57,63] value="orange"
      rules: QualifiedRule[65,104] block[75,104]
        prelude[0]: Delim[65,66] value="&"
        prelude[1]: Colon[66,67] value=":"
        prelude[2]: Colon[67,68] value=":"
        prelude[3]: Ident[68,74] value="before"
        prelude[4]: Whitespace[74,75] value=" "
        declarations: Declaration[77,101] name="--custom-property" name[77,94] value[96,101]
          value: Ident[96,101] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-property: pink;
  @media {
    --custom-property: orange;
    &::before {
      --custom-property: black;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{--custom-property:pink;@media{--custom-property:orange;&:before{--custom-property:black}}}
```

## prints {"mode":"copy"}: code

```
a { --custom-property: pink; @media { --custom-property: orange; &::before { --custom-property: black; } } }
```
