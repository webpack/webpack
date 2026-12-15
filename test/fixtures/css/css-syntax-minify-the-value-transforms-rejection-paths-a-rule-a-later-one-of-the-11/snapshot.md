## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] ident[29,30] colon[30,31] ident[31,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[10,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,23] block[12,23]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
        value: Ident[19,22] value="red"
    rules[1]: QualifiedRule[23,29] block[24,29]
      prelude: Ident[23,24] value="b"
      declarations: Declaration[25,28] name="x" name[25,26] value[27,28]
        value: Number[27,28] value=1 integer value[27,28]
    rules[2]: QualifiedRule[29,48] block[36,48]
      prelude[0]: Ident[29,30] value="a"
      prelude[1]: Colon[30,31] value=":"
      prelude[2]: Ident[31,36] value="hover"
      declarations: Declaration[37,47] name="color" name[37,42] value[43,47]
        value: Ident[43,47] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    color: red;
  }
  b {
    x: 1;
  }
  a:hover {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{a{color:red}b{x:1}a:hover{color:blue}}
```

## prints {"mode":"copy"}: code

```
@media all{a{color:red}b{x:1}a:hover{color:blue}}
```
