## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] semicolon[16,17] ident[17,39] colon[39,40] ident[40,43] semicolon[43,44] ident[44,58] colon[58,59] ident[59,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="flex-wrap" name[2,11] value[12,16]
      value: Ident[12,16] value="wrap"
    declarations[1]: Declaration[17,43] name="-webkit-flex-direction" name[17,39] value[40,43]
      value: Ident[40,43] value="row"
    declarations[2]: Declaration[44,62] name="flex-direction" name[44,58] value[59,62]
      value: Ident[59,62] value="row"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-wrap: wrap;
  -webkit-flex-direction: row;
  flex-direction: row;
}

```

## prints {"mode":"minify"}: code

```
a{flex-wrap:wrap;-webkit-flex-direction:row;flex-direction:row}
```

## prints {"mode":"minify","environment":{"browsers":["safari 8"]}}: code

```
a{-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-flex-direction:row;flex-direction:row}
```

## prints {"mode":"copy"}: code

```
a{flex-wrap:wrap;-webkit-flex-direction:row;flex-direction:row}
```
