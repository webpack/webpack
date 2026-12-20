## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,25] block[15,25]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="b"
    declarations: Declaration[16,24] name="margin" name[16,22] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
  rules[2]: QualifiedRule[25,38] block[27,38]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,27] value="c"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
  rules[3]: QualifiedRule[38,51] block[40,51]
    prelude[0]: Delim[38,39] value="."
    prelude[1]: Ident[39,40] value="a"
    declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
      value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  margin: 0;
}
.c {
  color: red;
}
.a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}.b{margin:0}.a,.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a,.c{color:red}.b{margin:0}.a{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}.b{margin:0}.c{color:red}.a{color:red}
```
