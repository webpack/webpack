## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] delim[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer whitespace[32,33] dimension[33,36|33,34|34,36]integer whitespace[36,37] dimension[37,40|37,38|38,40]integer whitespace[40,41] dimension[41,44|41,42|42,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] whitespace[47,48] delim[48,49] ident[49,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,53] ident[53,58] colon[58,59] whitespace[59,60] ident[60,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: AtRule[0,68] name="media" name[1,6] block[14,68]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    rules[0]: QualifiedRule[16,47] block[19,47]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      prelude[2]: Whitespace[18,19] value=" "
      declarations: Declaration[21,44] name="margin" name[21,27] value[29,44]
        value[0]: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
        value[1]: Whitespace[32,33] value=" "
        value[2]: Dimension[33,36] name="px" value=2 integer name[34,36] value[33,34]
        value[3]: Whitespace[36,37] value=" "
        value[4]: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
        value[5]: Whitespace[40,41] value=" "
        value[6]: Dimension[41,44] name="px" value=2 integer name[42,44] value[41,42]
    rules[1]: QualifiedRule[48,66] block[51,66]
      prelude[0]: Delim[48,49] value="."
      prelude[1]: Ident[49,50] value="b"
      prelude[2]: Whitespace[50,51] value=" "
      declarations: Declaration[53,63] name="color" name[53,58] value[60,63]
        value: Ident[60,63] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .a {
    margin: 1px 2px 1px 2px;
  }
  .b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.a{margin:1px 2px}.b{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen {
.a {
margin: 1px 2px 1px 2px;
}
.b {
color: red;
}
}
```
