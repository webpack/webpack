## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,35] right-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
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
    rules[1]: QualifiedRule[23,36] block[24,36]
      prelude: Ident[23,24] value="b"
      declarations: Declaration[25,35] name="color" name[25,30] value[31,35]
        value: Ident[31,35] value="blue"
    rules[2]: QualifiedRule[36,48] block[37,48]
      prelude: Ident[36,37] value="a"
      declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
        value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    color: red;
  }
  b {
    color: blue;
  }
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{b{color:blue}a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media all{a{color:red}b{color:blue}a{color:red}}
```
