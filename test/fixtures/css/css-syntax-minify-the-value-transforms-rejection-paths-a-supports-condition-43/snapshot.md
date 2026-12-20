## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,17] colon[17,18] percentage[18,24|18,23]number right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="supports" name[1,9] block[25,39]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,17] value="height"
      value[1]: Colon[17,18] value=":"
      value[2]: Percentage[18,24] value=10.5 value[18,23]
    rules: QualifiedRule[26,38] block[27,38]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
        value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (height: 10.5%) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(height:10.5%){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (height:10.50%){a{color:red}}
```
