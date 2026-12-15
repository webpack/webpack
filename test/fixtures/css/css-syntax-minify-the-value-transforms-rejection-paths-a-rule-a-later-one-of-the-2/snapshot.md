## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] hash[19,23|20,23] right-curly-bracket[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,36] right-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] hash[45,49|46,49] delim[49,50] ident[50,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="media" name[1,6] block[10,61]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,24] block[12,24]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,23] name="color" name[13,18] value[19,23]
        value: Hash[19,23] value="123" name[20,23]
    rules[1]: QualifiedRule[24,37] block[25,37]
      prelude: Ident[24,25] value="b"
      declarations: Declaration[26,36] name="color" name[26,31] value[32,36]
        value: Ident[32,36] value="blue"
    rules[2]: QualifiedRule[37,60] block[38,60]
      prelude: Ident[37,38] value="a"
      declarations: Declaration[39,59] name="color" important name[39,44] value[45,49]
        value: Hash[45,49] value="456" name[46,49]
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    color: #123;
  }
  b {
    color: blue;
  }
  a {
    color: #456 !important;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{b{color:blue}a{color:#456!important}}
```

## prints {"mode":"copy"}: code

```
@media all{a{color:#123}b{color:blue}a{color:#456!important}}
```
