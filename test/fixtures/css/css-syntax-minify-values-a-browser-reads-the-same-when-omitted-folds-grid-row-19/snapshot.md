## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,15] whitespace[15,16] number[16,17]integer semicolon[17,18] ident[18,29] colon[29,30] number[30,31]integer delim[31,32] number[32,34]integer right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="grid-row" name[2,10] value[11,17]
      value[0]: Ident[11,15] value="span"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Number[16,17] value=2 integer value[16,17]
    declarations[1]: Declaration[18,34] name="grid-column" name[18,29] value[30,34]
      value[0]: Number[30,31] value=1 integer value[30,31]
      value[1]: Delim[31,32] value="/"
      value[2]: Number[32,34] value=-1 integer value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: span 2;
  grid-column: 1/-1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:span 2/1/auto/-1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:span 2;grid-column:1/-1}
```
