## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer delim[13,14] number[14,15]integer delim[15,16] number[16,17]integer delim[17,18] number[18,19]integer semicolon[19,20] ident[20,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="grid-area" name[2,11] value[12,19]
      value[0]: Number[12,13] value=1 integer value[12,13]
      value[1]: Delim[13,14] value="/"
      value[2]: Number[14,15] value=3 integer value[14,15]
      value[3]: Delim[15,16] value="/"
      value[4]: Number[16,17] value=2 integer value[16,17]
      value[5]: Delim[17,18] value="/"
      value[6]: Number[18,19] value=4 integer value[18,19]
    declarations[1]: Declaration[20,38] name="grid-auto-flow" name[20,34] value[35,38]
      value: Ident[35,38] value="row"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: 1/3/2/4;
  grid-auto-flow: row;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:1/3/2/4;grid-auto-flow:row}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{grid-area:1/3/2/4;grid-auto-flow:row}
```

## prints {"mode":"copy"}: code

```
a{grid-area:1/3/2/4;grid-auto-flow:row}
```
