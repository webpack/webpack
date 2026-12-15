## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] function[10,12|10,11] right-square-bracket[12,13] semicolon[13,14] ident[14,19] colon[19,20] ident[20,23] right-parenthesis[23,24] right-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,40] colon[40,41] number[41,42]integer right-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,25] block[2,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,24] name="margin" name[3,9] value[10,24]
      value: Function[10,24] name="f" name[10,11]
        value[0]: RightSquareBracket[12,13] value="]"
        value[1]: Semicolon[13,14] value=";"
        value[2]: Ident[14,19] value="color"
        value[3]: Colon[19,20] value=":"
        value[4]: Ident[20,23] value="red"
  rules[1]: QualifiedRule[25,34] block[27,34]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,27] value="a"
    declarations: Declaration[28,33] name="top" name[28,31] value[32,33]
      value: Number[32,33] value=0 integer value[32,33]
  rules[2]: QualifiedRule[34,43] block[36,43]
    prelude[0]: Delim[34,35] value="."
    prelude[1]: Ident[35,36] value="b"
    declarations: Declaration[37,42] name="top" name[37,40] value[41,42]
      value: Number[41,42] value=1 integer value[41,42]
  rules[3]: QualifiedRule[43,52] block[45,52]
    prelude[0]: Delim[43,44] value="."
    prelude[1]: Ident[44,45] value="c"
    declarations: Declaration[46,51] name="top" name[46,49] value[50,51]
      value: Number[50,51] value=2 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: f(];color:red);
}
.a {
  top: 0;
}
.b {
  top: 1;
}
.c {
  top: 2;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:f(];color:red);top:0}.b{top:1}.c{top:2}
```

## prints {"mode":"copy"}: code

```
.a{margin:f(];color:red)}.a{top:0}.b{top:1}.c{top:2}
```
