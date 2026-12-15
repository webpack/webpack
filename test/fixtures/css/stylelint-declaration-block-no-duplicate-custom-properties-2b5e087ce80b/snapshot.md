## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] at-keyword[29,35|30,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,55] colon[55,56] whitespace[56,57] ident[57,63] semicolon[63,64] whitespace[64,65] delim[65,66] colon[66,67] colon[67,68] ident[68,74] whitespace[74,75] left-curly-bracket[75,76] whitespace[76,77] ident[77,94] colon[94,95] whitespace[95,96] ident[96,101] semicolon[101,102] whitespace[102,103] ident[103,120] colon[120,121] whitespace[121,122] ident[122,127] semicolon[127,128] whitespace[128,129] right-curly-bracket[129,130] whitespace[130,131] right-curly-bracket[131,132] whitespace[132,133] right-curly-bracket[133,134] end=134
```

## parses: tree

```
Stylesheet[0,134]
  rules: QualifiedRule[0,134] block[2,134]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="--custom-property" name[4,21] value[23,27]
      value: Ident[23,27] value="pink"
    rules: AtRule[29,132] name="media" name[30,35] block[36,132]
      prelude: Whitespace[35,36] value=" "
      declarations: Declaration[38,63] name="--custom-property" name[38,55] value[57,63]
        value: Ident[57,63] value="orange"
      rules: QualifiedRule[65,130] block[75,130]
        prelude[0]: Delim[65,66] value="&"
        prelude[1]: Colon[66,67] value=":"
        prelude[2]: Colon[67,68] value=":"
        prelude[3]: Ident[68,74] value="before"
        prelude[4]: Whitespace[74,75] value=" "
        declarations[0]: Declaration[77,101] name="--custom-property" name[77,94] value[96,101]
          value: Ident[96,101] value="black"
        declarations[1]: Declaration[103,127] name="--custom-property" name[103,120] value[122,127]
          value: Ident[122,127] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  --custom-property: pink;
  @media {
    --custom-property: orange;
    &::before {
      --custom-property: black;
      --custom-property: white;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{--custom-property:pink;@media{--custom-property:orange;&:before{--custom-property:white}}}
```

## prints {"mode":"copy"}: code

```
a { --custom-property: pink; @media { --custom-property: orange; &::before { --custom-property: black; --custom-property: white; } } }
```
