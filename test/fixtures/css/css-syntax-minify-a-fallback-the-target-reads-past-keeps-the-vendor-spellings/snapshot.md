## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] number[21,22]integer whitespace[22,23] number[23,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] ident[29,32] semicolon[32,33] ident[33,43] colon[43,44] number[44,45]integer whitespace[45,46] number[46,47]integer whitespace[47,48] dimension[48,51|48,49|49,51]integer whitespace[51,52] ident[52,55] right-curly-bracket[55,56] ident[56,57] colon[57,58] colon[58,59] ident[59,73] left-curly-bracket[73,74] ident[74,79] colon[79,80] ident[80,83] right-curly-bracket[83,84] ident[84,85] colon[85,86] colon[86,87] ident[87,96] left-curly-bracket[96,97] ident[97,102] colon[102,103] ident[103,106] right-curly-bracket[106,107] ident[107,108] colon[108,109] colon[109,110] ident[110,131] left-curly-bracket[131,132] ident[132,137] colon[137,138] ident[138,141] right-curly-bracket[141,142] end=142
```

## parses: tree

```
Stylesheet[0,142]
  rules[0]: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="-webkit-box-shadow" name[2,20] value[21,32]
      value[0]: Number[21,22] value=0 integer value[21,22]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Number[23,24] value=0 integer value[23,24]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
      value[5]: Whitespace[28,29] value=" "
      value[6]: Ident[29,32] value="red"
    declarations[1]: Declaration[33,55] name="box-shadow" name[33,43] value[44,55]
      value[0]: Number[44,45] value=0 integer value[44,45]
      value[1]: Whitespace[45,46] value=" "
      value[2]: Number[46,47] value=0 integer value[46,47]
      value[3]: Whitespace[47,48] value=" "
      value[4]: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
      value[5]: Whitespace[51,52] value=" "
      value[6]: Ident[52,55] value="red"
  rules[1]: QualifiedRule[56,84] block[73,84]
    prelude[0]: Ident[56,57] value="e"
    prelude[1]: Colon[57,58] value=":"
    prelude[2]: Colon[58,59] value=":"
    prelude[3]: Ident[59,73] value="-moz-selection"
    declarations: Declaration[74,83] name="color" name[74,79] value[80,83]
      value: Ident[80,83] value="red"
  rules[2]: QualifiedRule[84,107] block[96,107]
    prelude[0]: Ident[84,85] value="e"
    prelude[1]: Colon[85,86] value=":"
    prelude[2]: Colon[86,87] value=":"
    prelude[3]: Ident[87,96] value="selection"
    declarations: Declaration[97,106] name="color" name[97,102] value[103,106]
      value: Ident[103,106] value="red"
  rules[3]: QualifiedRule[107,142] block[131,142]
    prelude[0]: Ident[107,108] value="e"
    prelude[1]: Colon[108,109] value=":"
    prelude[2]: Colon[109,110] value=":"
    prelude[3]: Ident[110,131] value="-ms-input-placeholder"
    declarations: Declaration[132,141] name="color" name[132,137] value[138,141]
      value: Ident[138,141] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-box-shadow: 0 0 1px red;
  box-shadow: 0 0 1px red;
}
e::-moz-selection {
  color: red;
}
e::selection {
  color: red;
}
e::-ms-input-placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-box-shadow:0 0 1px red;box-shadow:0 0 1px red}e::-moz-selection{color:red}e::selection{color:red}e::-ms-input-placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18","and_uc 15.5"]}}: code

```
a{-webkit-box-shadow:0 0 1px red;box-shadow:0 0 1px red}e::selection{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18","kaios 2.5"]}}: code

```
a{box-shadow:0 0 1px red}e::-moz-selection{color:red}e::selection{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18","op_mini all"]}}: code

```
a{box-shadow:0 0 1px red}e::selection{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{box-shadow:0 0 1px red}e::selection{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18","unknown 1"]}}: code

```
a{-webkit-box-shadow:0 0 1px red;box-shadow:0 0 1px red}e::-moz-selection{color:red}e::selection{color:red}e::-ms-input-placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
a{-webkit-box-shadow:0 0 1px red;box-shadow:0 0 1px red}e::-moz-selection{color:red}e::selection{color:red}e::-ms-input-placeholder{color:red}
```
