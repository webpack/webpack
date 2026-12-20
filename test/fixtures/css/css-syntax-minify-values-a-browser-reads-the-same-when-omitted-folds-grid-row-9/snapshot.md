## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,15] whitespace[15,16] ident[16,17] semicolon[17,18] ident[18,29] colon[29,30] ident[30,34] whitespace[34,35] number[35,36]integer delim[36,37] number[37,38]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="grid-row" name[2,10] value[11,17]
      value[0]: Ident[11,15] value="span"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,17] value="a"
    declarations[1]: Declaration[18,38] name="grid-column" name[18,29] value[30,38]
      value[0]: Ident[30,34] value="span"
      value[1]: Whitespace[34,35] value=" "
      value[2]: Number[35,36] value=2 integer value[35,36]
      value[3]: Delim[36,37] value="/"
      value[4]: Number[37,38] value=3 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: span a;
  grid-column: span 2/3;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:span a/span 2/auto/3}
```

## prints {"mode":"copy"}: code

```
a{grid-row:span a;grid-column:span 2/3}
```
