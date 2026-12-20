## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,8] right-parenthesis[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] whitespace[25,26] colon[26,27] ident[27,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] delim[34,35] ident[35,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] ident[41,46] colon[46,47] whitespace[47,48] ident[48,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules[0]: QualifiedRule[0,25] block[10,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,8] value="foo"
    prelude[2]: Whitespace[9,10] value=" "
    declarations: Declaration[12,22] name="color" name[12,17] value[19,22]
      value: Ident[19,22] value="red"
  rules[1]: QualifiedRule[26,56] block[32,56]
    prelude[0]: Colon[26,27] value=":"
    prelude[1]: Ident[27,31] value="host"
    prelude[2]: Whitespace[31,32] value=" "
    rules: QualifiedRule[34,54] block[39,54]
      prelude[0]: Delim[34,35] value="."
      prelude[1]: Ident[35,38] value="bar"
      prelude[2]: Whitespace[38,39] value=" "
      declarations: Declaration[41,51] name="color" name[41,46] value[48,51]
        value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(.foo) {
  color: red;
}
:host {
  .bar {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{color:red}:host{.bar{color:red}}
```

## prints {"mode":"copy"}: code

```
:is(.foo) { color: red; } :host { .bar { color: red; } }
```
