## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,19] colon[19,20] ident[20,24] right-parenthesis[24,25] whitespace[25,26] ident[26,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] ident[33,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="supports" name[1,9] block[28,36]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,28] value="("
      value[0]: SimpleBlock[11,25] value="("
        value[0]: Ident[12,19] value="display"
        value[1]: Colon[19,20] value=":"
        value[2]: Ident[20,24] value="grid"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,27] value="x"
    rules: QualifiedRule[29,35] block[30,35]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,34] name="b" name[31,32] value[33,34]
        value: Ident[33,34] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports ((display:grid) x) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports((display:grid) x){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@supports ((display:grid) x){a{b:c}}
```
