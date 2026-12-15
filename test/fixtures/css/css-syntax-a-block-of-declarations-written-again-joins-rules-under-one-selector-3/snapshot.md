## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] whitespace[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,24] colon[24,25] string[25,30|26,29] right-curly-bracket[30,31] whitespace[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,38] colon[38,39] number[39,40]integer right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[14,31] block[16,31]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="b"
    declarations: Declaration[17,30] name="content" name[17,24] value[25,30]
      value: String[25,30] value="\"'" value[26,29]
  rules[2]: QualifiedRule[32,41] block[34,41]
    prelude[0]: Delim[32,33] value="."
    prelude[1]: Ident[33,34] value="b"
    declarations: Declaration[35,40] name="top" name[35,38] value[39,40]
      value: Number[39,40] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
.b {
  color: red;
}
.b {
  content: "\"'";
}
.b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.b{color:red;content:"\"'";top:0}
```

## prints {"mode":"copy"}: code

```
.b{color:red}
.b{content:"\"'"}
.b{top:0}
```
