## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] comment[19,26|21,24|19,21]/* ident[26,30] right-parenthesis[30,31] left-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="supports" name[1,9] block[31,45]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,31] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[26,30] value="grid"
    rules: QualifiedRule[32,44] block[33,44]
      prelude: Ident[32,33] value="a"
      declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
        value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (display: /* c */ grid) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (display:/* c */grid){a{color:red}}
```
