## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] ident[27,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[22,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
    rules: QualifiedRule[23,29] block[24,29]
      prelude: Ident[23,24] value="a"
      declarations: Declaration[25,28] name="b" name[25,26] value[27,28]
        value: Ident[27,28] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1px) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px){a{b:c}}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
@media (min-width:1px){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (min-width:1px){a{b:c}}
```
