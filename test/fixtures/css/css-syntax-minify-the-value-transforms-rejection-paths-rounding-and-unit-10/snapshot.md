## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] dimension[17,21|17,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] dimension[27,31|27,29|29,31]integer right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="supports" name[1,9] block[22,33]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,22] value="("
      value[0]: Ident[11,16] value="width"
      value[1]: Colon[16,17] value=":"
      value[2]: Dimension[17,21] name="px" value=16 integer name[19,21] value[17,19]
    rules: QualifiedRule[23,32] block[24,32]
      prelude: Ident[23,24] value="a"
      declarations: Declaration[25,31] name="x" name[25,26] value[27,31]
        value: Dimension[27,31] name="px" value=16 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
@supports (width: 16px) {
  a {
    x: 16px;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(width:16px){a{x:16px}}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
@supports(width:16px){a{x:1pc}}
```

## prints {"mode":"copy"}: code

```
@supports (width:16px){a{x:16px}}
```
