## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] dimension[17,25|17,23|23,25]number right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="supports" name[1,9] block[26,40]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,26] value="("
      value[0]: Ident[11,16] value="width"
      value[1]: Colon[16,17] value=":"
      value[2]: Dimension[17,25] name="px" value=480 name[23,25] value[17,23]
    rules: QualifiedRule[27,39] block[28,39]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (width:0480.0px) {
  a {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
@supports(width:480.0px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (width:0480.0px){a{color:red}}
```
