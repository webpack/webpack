## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] comment[8,29|10,27|8,10]/* whitespace[29,30] ident[30,39] colon[39,40] whitespace[40,41] dimension[41,45|41,43|43,45]integer right-parenthesis[45,46] whitespace[46,47] left-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="media" name[1,6] block[47,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,46] value="("
      value[0]: Whitespace[29,30] value=" "
      value[1]: Ident[30,39] value="min-width"
      value[2]: Colon[39,40] value=":"
      value[3]: Whitespace[40,41] value=" "
      value[4]: Dimension[41,45] name="em" value=50 integer name[43,45] value[41,43]
    prelude[2]: Whitespace[46,47] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (/* max-width: 50em */ min-width: 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (/* max-width: 50em */ min-width: 50em) { }
```
