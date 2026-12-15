## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] dimension[17,21|17,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="supports" name[1,9] block[22,36]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,22] value="("
      value[0]: Ident[11,16] value="width"
      value[1]: Colon[16,17] value=":"
      value[2]: Dimension[17,21] name="px" value=16 integer name[19,21] value[17,19]
    rules: QualifiedRule[23,35] block[24,35]
      prelude: Ident[23,24] value="a"
      declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (width: 16px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(width:16px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (width:16px){a{color:red}}
```
