## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] dimension[14,17|14,15|15,17]integer right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] right-curly-bracket[31,32] at-keyword[32,42|33,42] whitespace[42,43] function[43,49|43,48] ident[49,52] colon[52,53] dimension[53,56|53,54|54,56]integer right-parenthesis[56,57] left-curly-bracket[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,65] colon[65,66] ident[66,69] right-curly-bracket[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules[0]: AtRule[0,32] name="media" name[1,6] block[18,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,18] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Colon[13,14] value=":"
      value[2]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
    rules: QualifiedRule[19,31] block[20,31]
      prelude: Ident[19,20] value="a"
      declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
        value: Ident[27,30] value="red"
  rules[1]: AtRule[32,71] name="container" name[33,42] block[57,71]
    prelude[0]: Whitespace[42,43] value=" "
    prelude[1]: Function[43,57] name="style" name[43,48]
      value[0]: Ident[49,52] value="--a"
      value[1]: Colon[52,53] value=":"
      value[2]: Dimension[53,56] name="px" value=1 integer name[54,56] value[53,54]
    rules: QualifiedRule[58,70] block[59,70]
      prelude: Ident[58,59] value="a"
      declarations: Declaration[60,69] name="color" name[60,65] value[66,69]
        value: Ident[66,69] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (width: 1px) {
  a {
    color: red;
  }
}
@container style(--a: 1px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width:1px){a{color:red}}@container style(--a:1px){a{color:red}}
```

## prints {"mode":"beautify","visit":{"types":["Dimension"],"at":[{"type":"Dimension","source":"1px","do":"replace","with":"2px"}]}}: code

```
@media (width: 2px) {
  a {
    color: red;
  }
}
@container style(--a: 2px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"beautify","visit":{"types":["Dimension"],"at":[{"type":"Dimension","source":"1px","do":"replace","with":"2px"}]}}: visits

```
Dimension[14,17] !replace
Dimension[71,74]
/Dimension
Dimension[53,56] !replace
Dimension[119,122]
/Dimension
```

## prints {"mode":"copy"}: code

```
@media (width:1px){a{color:red}}@container style(--a:1px){a{color:red}}
```
