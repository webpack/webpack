## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] number[19,22]number right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="supports" name[1,9] block[23,37]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,23] value="("
      value[0]: Ident[11,18] value="z-index"
      value[1]: Colon[18,19] value=":"
      value[2]: Number[19,22] value=1 value[19,22]
    rules: QualifiedRule[24,36] block[25,36]
      prelude: Ident[24,25] value="a"
      declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
        value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (z-index: 1.0) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(z-index:1.0){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (z-index:1.0){a{color:red}}
```
