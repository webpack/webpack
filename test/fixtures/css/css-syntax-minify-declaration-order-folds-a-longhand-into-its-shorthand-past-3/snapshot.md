## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer semicolon[12,13] ident[13,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,43] colon[43,44] percentage[44,48|44,47]integer semicolon[48,49] ident[49,59] colon[59,60] percentage[60,64|60,63]integer right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[1,65]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="-ms-flex" name[2,10] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[13,19] name="flex" name[13,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
    declarations[2]: Declaration[20,48] name="-ms-flex-preferred-size" name[20,43] value[44,48]
      value: Percentage[44,48] value=100 integer value[44,47]
    declarations[3]: Declaration[49,64] name="flex-basis" name[49,59] value[60,64]
      value: Percentage[60,64] value=100 integer value[60,63]
```

## prints {"mode":"beautify"}: code

```
a {
  -ms-flex: 1;
  flex: 1;
  -ms-flex-preferred-size: 100%;
  flex-basis: 100%;
}

```

## prints {"mode":"minify"}: code

```
a{-ms-flex:1;flex:1;-ms-flex-preferred-size:100%;flex-basis:100%}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{flex:100%}
```

## prints {"mode":"copy"}: code

```
a{-ms-flex:1;flex:1;-ms-flex-preferred-size:100%;flex-basis:100%}
```
