## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] number[19,22]number right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] ident[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="supports" name[1,9] block[23,31]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,23] value="("
      value[0]: Ident[11,18] value="z-index"
      value[1]: Colon[18,19] value=":"
      value[2]: Number[19,22] value=0 value[19,22]
    rules: QualifiedRule[24,30] block[25,30]
      prelude: Ident[24,25] value="a"
      declarations: Declaration[26,29] name="b" name[26,27] value[28,29]
        value: Ident[28,29] value="c"
```

## prints {"mode":"beautify"}: code

```
@supports (z-index: 0.0) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(z-index:.0){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@supports (z-index:0.0){a{b:c}}
```
