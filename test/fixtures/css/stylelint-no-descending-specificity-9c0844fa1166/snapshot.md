## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] ident[7,10] right-parenthesis[10,11] colon[11,12] ident[12,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,25] colon[25,26] whitespace[26,27] ident[27,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] whitespace[33,34] ident[34,35] colon[35,36] colon[36,37] ident[37,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,51] colon[51,52] whitespace[52,53] ident[53,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: QualifiedRule[0,33] block[18,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,11] name="not" name[2,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,10] value="foo"
    prelude[3]: Colon[11,12] value=":"
    prelude[4]: Ident[12,17] value="hover"
    prelude[5]: Whitespace[17,18] value=" "
    declarations: Declaration[20,30] name="color" name[20,25] value[27,30]
      value: Ident[27,30] value="red"
  rules[1]: QualifiedRule[34,59] block[44,59]
    prelude[0]: Ident[34,35] value="a"
    prelude[1]: Colon[35,36] value=":"
    prelude[2]: Colon[36,37] value=":"
    prelude[3]: Ident[37,43] value="before"
    prelude[4]: Whitespace[43,44] value=" "
    declarations: Declaration[46,56] name="color" name[46,51] value[53,56]
      value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
a:not(.foo):hover {
  color: red;
}
a::before {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:not(.foo):hover{color:red}a:before{color:red}
```

## prints {"mode":"copy"}: code

```
a:not(.foo):hover { color: red; } a::before { color: red; }
```
