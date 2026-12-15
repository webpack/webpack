## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] number[19,24]number right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] ident[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="supports" name[1,9] block[25,33]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,18] value="opacity"
      value[1]: Colon[18,19] value=":"
      value[2]: Number[19,24] value=2 value[19,24]
    rules: QualifiedRule[26,32] block[27,32]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,31] name="b" name[28,29] value[30,31]
        value: Ident[30,31] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports (opacity: 0.2e1) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(opacity:0.2e1){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@supports (opacity:0.2e1){a{b:c}}
```
