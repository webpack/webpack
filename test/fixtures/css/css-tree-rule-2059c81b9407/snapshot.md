## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,17] semicolon[17,18] whitespace[18,19] delim[19,20] colon[20,21] ident[21,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] whitespace[44,45] at-keyword[45,50|46,50] whitespace[50,51] colon[51,52] function[52,56|52,55] delim[56,57] right-parenthesis[57,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] ident[61,66] colon[66,67] whitespace[67,68] ident[68,71] semicolon[71,72] whitespace[72,73] right-curly-bracket[73,74] whitespace[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[4,76]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    declarations: Declaration[6,17] name="color" name[6,11] value[13,17]
      value: Ident[13,17] value="blue"
    rules[0]: QualifiedRule[19,44] block[27,44]
      prelude[0]: Delim[19,20] value="&"
      prelude[1]: Colon[20,21] value=":"
      prelude[2]: Ident[21,26] value="hover"
      prelude[3]: Whitespace[26,27] value=" "
      declarations: Declaration[29,41] name="color" name[29,34] value[36,41]
        value: Ident[36,41] value="green"
    rules[1]: AtRule[45,74] name="nest" name[46,50] block[59,74]
      prelude[0]: Whitespace[50,51] value=" "
      prelude[1]: Colon[51,52] value=":"
      prelude[2]: Function[52,58] name="not" name[52,55]
        value: Delim[56,57] value="&"
      prelude[3]: Whitespace[58,59] value=" "
      declarations: Declaration[61,71] name="color" name[61,66] value[68,71]
        value: Ident[68,71] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: blue;
  &:hover {
    color: green;
  }
  @nest :not(&) {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{color:blue;&:hover{color:green}@nest :not(&){color:red}}
```

## prints {"mode":"copy"}: code

```
.foo{ color: blue; &:hover { color: green; } @nest :not(&) { color: red; } }
```
