## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,17] semicolon[17,18] whitespace[18,19] at-keyword[19,28|20,28] whitespace[28,29] left-parenthesis[29,30] ident[30,34] colon[34,35] whitespace[35,36] ident[36,41] right-parenthesis[41,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] ident[45,50] colon[50,51] whitespace[51,52] ident[52,55] semicolon[55,56] whitespace[56,57] at-keyword[57,66|58,66] whitespace[66,67] left-parenthesis[67,68] ident[68,73] colon[73,74] whitespace[74,75] ident[75,81] right-parenthesis[81,82] whitespace[82,83] left-curly-bracket[83,84] whitespace[84,85] ident[85,90] colon[90,91] whitespace[91,92] ident[92,97] semicolon[97,98] whitespace[98,99] right-curly-bracket[99,100] whitespace[100,101] right-curly-bracket[101,102] whitespace[102,103] right-curly-bracket[103,104] end=104
```

## parses: tree

```
Stylesheet[0,104]
  rules: QualifiedRule[0,104] block[4,104]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    declarations: Declaration[6,17] name="color" name[6,11] value[13,17]
      value: Ident[13,17] value="blue"
    rules: AtRule[19,102] name="supports" name[20,28] block[43,102]
      prelude[0]: Whitespace[28,29] value=" "
      prelude[1]: SimpleBlock[29,42] value="("
        value[0]: Ident[30,34] value="prop"
        value[1]: Colon[34,35] value=":"
        value[2]: Whitespace[35,36] value=" "
        value[3]: Ident[36,41] value="value"
      prelude[2]: Whitespace[42,43] value=" "
      declarations: Declaration[45,55] name="color" name[45,50] value[52,55]
        value: Ident[52,55] value="red"
      rules: AtRule[57,100] name="supports" name[58,66] block[83,100]
        prelude[0]: Whitespace[66,67] value=" "
        prelude[1]: SimpleBlock[67,82] value="("
          value[0]: Ident[68,73] value="prop2"
          value[1]: Colon[73,74] value=":"
          value[2]: Whitespace[74,75] value=" "
          value[3]: Ident[75,81] value="value2"
        prelude[2]: Whitespace[82,83] value=" "
        declarations: Declaration[85,97] name="color" name[85,90] value[92,97]
          value: Ident[92,97] value="green"
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: blue;
  @supports (prop: value) {
    color: red;
    @supports (prop2: value2) {
      color: green;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{color:blue;@supports(prop:value){color:red;@supports(prop2:value2){color:green}}}
```

## prints {"mode":"copy"}: code

```
.foo{ color: blue; @supports (prop: value) { color: red; @supports (prop2: value2) { color: green; } } }
```
