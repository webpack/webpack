## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,18] at-keyword[18,23|19,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,34] ident[34,35] colon[35,36] whitespace[36,37] ident[37,38] semicolon[38,39] whitespace[39,44] right-curly-bracket[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="media" name[1,6] block[12,47]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="test"
    prelude[2]: Whitespace[11,12] value=" "
    rules: AtRule[18,45] name="page" name[19,23] block[24,45]
      prelude: Whitespace[23,24] value=" "
      declarations: Declaration[34,38] name="p" name[34,35] value[37,38]
        value: Ident[37,38] value="v"
```

## prints {"mode":"beautify"}: code

```
@media test {
  @page {
    p: v;
  }
}

```

## prints {"mode":"minify"}: code

```
@media test{@page{p:v}}
```

## prints {"mode":"copy"}: code

```
@media test {
    @page {
        p: v;
    }
}
```
