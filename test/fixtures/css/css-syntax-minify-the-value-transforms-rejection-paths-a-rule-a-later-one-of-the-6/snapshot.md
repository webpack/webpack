## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] delim[22,23] ident[23,32] right-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="media" name[1,6] block[10,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,33] block[12,33]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,32] name="color" important name[13,18] value[19,22]
        value: Ident[19,22] value="red"
    rules[1]: QualifiedRule[33,39] block[34,39]
      prelude: Ident[33,34] value="b"
      declarations: Declaration[35,38] name="x" name[35,36] value[37,38]
        value: Number[37,38] value=1 integer value[37,38]
    rules[2]: QualifiedRule[39,52] block[40,52]
      prelude: Ident[39,40] value="a"
      declarations: Declaration[41,51] name="color" name[41,46] value[47,51]
        value: Ident[47,51] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    color: red !important;
  }
  b {
    x: 1;
  }
  a {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{a{color:red!important}b{x:1}a{color:blue}}
```

## prints {"mode":"copy"}: code

```
@media all{a{color:red!important}b{x:1}a{color:blue}}
```
