## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,15] colon[15,16] whitespace[16,17] number[17,18]integer whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] ident[21,24] colon[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] whitespace[30,31] ident[31,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,41] colon[41,42] whitespace[42,43] number[43,44]integer whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,48] block[3,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="x"
    prelude[2]: Whitespace[2,3] value=" "
    rules[0]: QualifiedRule[5,20] block[7,20]
      prelude[0]: Ident[5,6] value="a"
      prelude[1]: Whitespace[6,7] value=" "
      declarations: Declaration[9,19] name="margin" name[9,15] value[17,18]
        value: Number[17,18] value=0 integer value[17,18]
    rules[1]: QualifiedRule[31,46] block[33,46]
      prelude[0]: Ident[31,32] value="b"
      prelude[1]: Whitespace[32,33] value=" "
      declarations: Declaration[35,45] name="margin" name[35,41] value[43,44]
        value: Number[43,44] value=0 integer value[43,44]
    declarations: Declaration[21,29] name="top" name[21,24] value[26,29]
      value: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
.x {
  a {
    margin: 0;
  }
  top: 1px;
  b {
    margin: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.x{a{margin:0}top:1px;b{margin:0}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.x{a{margin:0}top:1px;b{margin:0}}
```

## prints {"mode":"copy"}: code

```
.x { a { margin: 0 } top: 1px; b { margin: 0 } }

```
