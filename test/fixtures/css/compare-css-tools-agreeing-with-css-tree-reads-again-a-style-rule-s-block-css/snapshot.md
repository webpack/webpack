## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] ident[18,19] right-curly-bracket[19,20] at-keyword[20,26|21,26] whitespace[26,27] left-parenthesis[27,28] ident[28,29] right-parenthesis[29,30] left-curly-bracket[30,31] ident[31,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] ident[37,41] colon[41,42] number[42,43]integer right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[37,43] name="left" name[37,41] value[42,43]
      value: Number[42,43] value=0 integer value[42,43]
    rules[0]: QualifiedRule[13,20] block[15,20]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="b"
      declarations: Declaration[16,19] name="x" name[16,17] value[18,19]
        value: Ident[18,19] value="y"
    rules[1]: AtRule[20,37] name="media" name[21,26] block[30,37]
      prelude[0]: Whitespace[26,27] value=" "
      prelude[1]: SimpleBlock[27,30] value="("
        value: Ident[28,29] value="x"
      declarations: Declaration[31,36] name="top" name[31,34] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  .b {
    x: y;
  }
  @media (x) {
    top: 0;
  }
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;.b{x:y}@media (x){top:0}left:0}
```

## prints {"mode":"copy"}: code

```
.a{color:red;.b{x:y}@media (x){top:0}left:0}
```
