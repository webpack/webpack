## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] dimension[19,22|19,20|20,22]integer right-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] function[37,42|37,41] dimension[42,45|42,43|43,45]integer whitespace[45,46] delim[46,47] whitespace[47,48] percentage[48,50|48,49]integer right-parenthesis[50,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="media" name[1,6] block[10,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,23] block[12,23]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,22] name="width" name[13,18] value[19,22]
        value: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
    rules[1]: QualifiedRule[23,29] block[24,29]
      prelude: Ident[23,24] value="b"
      declarations: Declaration[25,28] name="x" name[25,26] value[27,28]
        value: Number[27,28] value=1 integer value[27,28]
    rules[2]: QualifiedRule[29,52] block[30,52]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,51] name="width" name[31,36] value[37,51]
        value: Function[37,51] name="calc" name[37,41]
          value[0]: Dimension[42,45] name="px" value=1 integer name[43,45] value[42,43]
          value[1]: Whitespace[45,46] value=" "
          value[2]: Delim[46,47] value="+"
          value[3]: Whitespace[47,48] value=" "
          value[4]: Percentage[48,50] value=1 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    width: 1px;
  }
  b {
    x: 1;
  }
  a {
    width: calc(1px + 1%);
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{a{width:1px}b{x:1}a{width:calc(1px + 1%)}}
```

## prints {"mode":"copy"}: code

```
@media all{a{width:1px}b{x:1}a{width:calc(1px + 1%)}}
```
