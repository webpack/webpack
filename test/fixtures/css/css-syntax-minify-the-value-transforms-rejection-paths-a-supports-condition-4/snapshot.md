## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] function[17,22|17,21] dimension[22,25|22,23|23,25]integer dimension[25,29|25,27|27,29]integer right-parenthesis[29,30] right-parenthesis[30,31] left-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="supports" name[1,9] block[31,45]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,31] value="("
      value[0]: Ident[11,16] value="width"
      value[1]: Colon[16,17] value=":"
      value[2]: Function[17,30] name="calc" name[17,21]
        value[0]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
        value[1]: Dimension[25,29] name="px" value=2 integer name[27,29] value[25,27]
    rules: QualifiedRule[32,44] block[33,44]
      prelude: Ident[32,33] value="a"
      declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
        value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (width: calc(1px+2px)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(width:calc(1px+2px)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (width:calc(1px+2px)){a{color:red}}
```
