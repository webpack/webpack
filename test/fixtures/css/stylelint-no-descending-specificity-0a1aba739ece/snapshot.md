## tokenizes: tokens

```
ident[0,1] whitespace[1,2] colon[2,3] function[3,9|3,8] ident[9,10] comma[10,11] whitespace[11,12] ident[12,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] colon[31,32] function[32,38|32,37] ident[38,39] comma[39,40] whitespace[40,41] ident[41,42] right-parenthesis[42,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,51] colon[51,52] whitespace[52,53] ident[53,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: QualifiedRule[0,30] block[15,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,14] name="where" name[3,8]
      value[0]: Ident[9,10] value="a"
      value[1]: Comma[10,11] value=","
      value[2]: Whitespace[11,12] value=" "
      value[3]: Ident[12,13] value="b"
    prelude[4]: Whitespace[14,15] value=" "
    declarations: Declaration[17,27] name="color" name[17,22] value[24,27]
      value: Ident[24,27] value="red"
  rules[1]: QualifiedRule[31,59] block[44,59]
    prelude[0]: Colon[31,32] value=":"
    prelude[1]: Function[32,43] name="where" name[32,37]
      value[0]: Ident[38,39] value="c"
      value[1]: Comma[39,40] value=","
      value[2]: Whitespace[40,41] value=" "
      value[3]: Ident[41,42] value="d"
    prelude[2]: Whitespace[43,44] value=" "
    declarations: Declaration[46,56] name="color" name[46,51] value[53,56]
      value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
a :where(a, b) {
  color: red;
}
:where(c, d) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a :where(a,b){color:red}:where(c,d){color:red}
```

## prints {"mode":"copy"}: code

```
a :where(a, b) { color: red; } :where(c, d) { color: red; }
```
