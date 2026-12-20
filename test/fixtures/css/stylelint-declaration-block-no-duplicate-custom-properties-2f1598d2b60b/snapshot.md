## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] delim[31,32] colon[32,33] ident[33,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] ident[41,58] colon[58,59] whitespace[59,60] ident[60,66] semicolon[66,67] whitespace[67,68] ident[68,85] colon[85,86] whitespace[86,87] ident[87,92] semicolon[92,93] whitespace[93,94] right-curly-bracket[94,95] whitespace[95,96] right-curly-bracket[96,97] whitespace[97,98] right-curly-bracket[98,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules: QualifiedRule[0,99] block[2,99]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="--cUstOm-prOpErtY" name[4,21] value[23,27]
      value: Ident[23,27] value="pink"
    rules: QualifiedRule[29,97] block[29,97]
      rules: QualifiedRule[31,95] block[39,95]
        prelude[0]: Delim[31,32] value="&"
        prelude[1]: Colon[32,33] value=":"
        prelude[2]: Ident[33,38] value="hover"
        prelude[3]: Whitespace[38,39] value=" "
        declarations[0]: Declaration[41,66] name="--custom-property" name[41,58] value[60,66]
          value: Ident[60,66] value="orange"
        declarations[1]: Declaration[68,92] name="--cUstOm-prOpErtY" name[68,85] value[87,92]
          value: Ident[87,92] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  --cUstOm-prOpErtY: pink;
   {
    &:hover {
      --custom-property: orange;
      --cUstOm-prOpErtY: black;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{--cUstOm-prOpErtY:pink;{&:hover{--custom-property:orange;--cUstOm-prOpErtY:black}}}
```

## prints {"mode":"copy"}: code

```
a { --cUstOm-prOpErtY: pink; { &:hover { --custom-property: orange; --cUstOm-prOpErtY: black; } } }
```
