## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] delim[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] delim[23,24] colon[24,25] ident[25,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] ident[33,38] colon[38,39] whitespace[39,40] ident[40,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="supports" name[1,9] block[16,50]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="b"
    prelude[2]: Whitespace[15,16] value=" "
    rules: QualifiedRule[18,48] block[21,48]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,20] value="a"
      prelude[2]: Whitespace[20,21] value=" "
      rules: QualifiedRule[23,46] block[31,46]
        prelude[0]: Delim[23,24] value="&"
        prelude[1]: Colon[24,25] value=":"
        prelude[2]: Ident[25,30] value="hover"
        prelude[3]: Whitespace[30,31] value=" "
        declarations: Declaration[33,43] name="color" name[33,38] value[40,43]
          value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) {
  .a {
    &:hover {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b){.a{&:hover{color:red}}}
```

## prints {"mode":"copy"}: code

```
@supports (a:b) {
.a {
&:hover {
color: red;
}
}
}
```
