## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] whitespace[25,26] ident[26,27] colon[27,28] function[28,32|28,31] delim[32,33] ident[33,36] right-parenthesis[36,37] colon[37,38] ident[38,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,51] colon[51,52] whitespace[52,53] ident[53,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] whitespace[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: QualifiedRule[0,25] block[10,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,22] name="color" name[12,17] value[19,22]
      value: Ident[19,22] value="red"
  rules[1]: QualifiedRule[26,59] block[44,59]
    prelude[0]: Ident[26,27] value="a"
    prelude[1]: Colon[27,28] value=":"
    prelude[2]: Function[28,37] name="not" name[28,31]
      value[0]: Delim[32,33] value="."
      value[1]: Ident[33,36] value="foo"
    prelude[3]: Colon[37,38] value=":"
    prelude[4]: Ident[38,43] value="hover"
    prelude[5]: Whitespace[43,44] value=" "
    declarations: Declaration[46,56] name="color" name[46,51] value[53,56]
      value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
a::before {
  color: red;
}
a:not(.foo):hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:before{color:red}a:not(.foo):hover{color:red}
```

## prints {"mode":"copy"}: code

```
a::before { color: red; } a:not(.foo):hover { color: red; } 
```
