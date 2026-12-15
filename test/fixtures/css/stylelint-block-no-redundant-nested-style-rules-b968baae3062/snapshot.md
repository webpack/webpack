## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] colon[5,6] colon[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,23] colon[23,24] whitespace[24,25] string[25,27|26,26] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,30] block[14,30]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Colon[6,7] value=":"
      prelude[3]: Ident[7,13] value="before"
      prelude[4]: Whitespace[13,14] value=" "
      declarations: Declaration[16,27] name="content" name[16,23] value[25,27]
        value: String[25,27] value[26,26]
```

## prints {"mode":"beautify"}: code

```
a {
  &::before {
    content: "";
  }
}

```

## prints {"mode":"minify"}: code

```
a{&:before{content:""}}
```

## prints {"mode":"copy"}: code

```
a { &::before { content: ""; } }
```
