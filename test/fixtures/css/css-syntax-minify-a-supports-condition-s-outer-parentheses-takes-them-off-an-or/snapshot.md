## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,19] colon[19,20] ident[20,24] right-parenthesis[24,25] whitespace[25,26] ident[26,28] whitespace[28,29] left-parenthesis[29,30] ident[30,31] right-parenthesis[31,32] right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] colon[37,38] ident[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="supports" name[1,9] block[33,41]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,33] value="("
      value[0]: SimpleBlock[11,25] value="("
        value[0]: Ident[12,19] value="display"
        value[1]: Colon[19,20] value=":"
        value[2]: Ident[20,24] value="grid"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,28] value="or"
      value[3]: Whitespace[28,29] value=" "
      value[4]: SimpleBlock[29,32] value="("
        value: Ident[30,31] value="x"
    rules: QualifiedRule[34,40] block[35,40]
      prelude: Ident[34,35] value="a"
      declarations: Declaration[36,39] name="b" name[36,37] value[38,39]
        value: Ident[38,39] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports ((display: grid) or (x)) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid) or (x){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@supports ((display:grid) or (x)){a{b:c}}
```
