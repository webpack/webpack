## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] delim[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] whitespace[17,18] at-keyword[18,24|19,24] delim[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] ident[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] whitespace[33,34] at-keyword[34,41|35,41] delim[41,42] left-curly-bracket[42,43] left-curly-bracket[43,44] whitespace[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: AtRule[0,17] name="foo" name[1,4] block[6,17]
    prelude[0]: Whitespace[4,5] value=" "
    prelude[1]: Delim[5,6] value="-"
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
  rules[1]: AtRule[18,33] name="media" name[19,24] block[25,33]
    prelude: Delim[24,25] value="+"
    rules: QualifiedRule[26,32] block[27,32]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,31] name="b" name[28,29] value[30,31]
        value: Ident[30,31] value="c"
  rules[2]: AtRule[34,45] name="import" name[35,41] block[42,45]
    prelude: Delim[41,42] value="+"
    rules: QualifiedRule[43,45] block[43,45]
```

## prints {"mode":"beautify"}: code

```
@foo - {
  color: red;
}
@media + {
  a {
    b: c;
  }
}
@import+ {
   {
  }
}

```

## prints {"mode":"minify"}: code

```
@foo -{color:red}@media+{a{b:c}}@import+{}
```

## prints {"mode":"copy"}: code

```
@foo -{color:red}
@media+{a{b:c}}
@import+{{

```
