## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,19] colon[19,20] ident[20,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] ident[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="supports" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,34] value="("
      value[0]: SimpleBlock[11,25] value="("
        value[0]: Ident[12,19] value="display"
        value[1]: Colon[19,20] value=":"
        value[2]: Ident[20,24] value="grid"
      value[1]: Whitespace[25,26] value=" "
      value[2]: SimpleBlock[26,34] value="{"
        value[0]: Ident[27,28] value="a"
        value[1]: SimpleBlock[28,33] value="{"
          value[0]: Ident[29,30] value="b"
          value[1]: Colon[30,31] value=":"
          value[2]: Ident[31,32] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports ((display: grid) {a{b:c}});

```

## prints {"mode":"minify"}: code

```
@supports((display:grid){a{b:c}});
```

## prints {"mode":"copy"}: code

```
@supports ((display:grid) {a{b:c}}
```
