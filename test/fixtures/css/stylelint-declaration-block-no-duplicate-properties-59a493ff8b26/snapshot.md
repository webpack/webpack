## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] delim[19,20] colon[20,21] ident[21,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,42] semicolon[42,43] whitespace[43,44] ident[44,49] colon[49,50] whitespace[50,51] ident[51,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] whitespace[59,60] right-curly-bracket[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="pink"
    rules: QualifiedRule[17,61] block[17,61]
      rules: QualifiedRule[19,59] block[27,59]
        prelude[0]: Delim[19,20] value="&"
        prelude[1]: Colon[20,21] value=":"
        prelude[2]: Ident[21,26] value="hover"
        prelude[3]: Whitespace[26,27] value=" "
        declarations[0]: Declaration[29,42] name="color" name[29,34] value[36,42]
          value: Ident[36,42] value="orange"
        declarations[1]: Declaration[44,56] name="color" name[44,49] value[51,56]
          value: Ident[51,56] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
   {
    &:hover {
      color: orange;
      color: black;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:pink;{&:hover{color:#000}}}
```

## prints {"mode":"copy"}: code

```
a { color: pink; { &:hover { color: orange; color: black; } } }
```
