## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] dimension[17,23|17,21|21,23]number right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="supports" name[1,9] block[24,38]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,16] value="width"
      value[1]: Colon[16,17] value=":"
      value[2]: Dimension[17,23] name="px" value=0.5 name[21,23] value[17,21]
    rules: QualifiedRule[25,37] block[26,37]
      prelude: Ident[25,26] value="a"
      declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
        value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (width: 5e-1px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(width:5E-1px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (width:5E-1px){a{color:red}}
```
