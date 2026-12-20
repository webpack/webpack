## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,28] colon[28,29] ident[29,30] right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="media" name[1,6] block[24,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,17] value="MIN-WIDTH"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,23] name="PX" value=100 integer name[21,23] value[18,21]
    rules: QualifiedRule[25,31] block[26,31]
      prelude: Ident[25,26] value="a"
      declarations: Declaration[27,30] name="b" name[27,28] value[29,30]
        value: Ident[29,30] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 100px) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=100px){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (MIN-WIDTH:100PX){a{b:c}}
```
