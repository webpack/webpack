## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,19] semicolon[19,20] ident[20,27] colon[27,28] ident[28,33] semicolon[33,34] ident[34,40] colon[40,41] ident[41,48] semicolon[48,49] ident[49,60] colon[60,61] number[61,62]integer right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="position" name[2,10] value[11,19]
      value: Ident[11,19] value="relative"
    declarations[1]: Declaration[20,33] name="display" name[20,27] value[28,33]
      value: Ident[28,33] value="block"
    declarations[2]: Declaration[34,48] name="cursor" name[34,40] value[41,48]
      value: Ident[41,48] value="pointer"
    declarations[3]: Declaration[49,62] name="line-height" name[49,60] value[61,62]
      value: Number[61,62] value=0 integer value[61,62]
```

## prints {"mode":"beautify"}: code

```
a {
  position: relative;
  display: block;
  cursor: pointer;
  line-height: 0;
}

```

## prints {"mode":"minify"}: code

```
a{cursor:pointer;line-height:0;display:block;position:relative}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{cursor:pointer;line-height:0;display:block;position:relative}
```

## prints {"mode":"copy"}: code

```
a{position:relative;display:block;cursor:pointer;line-height:0}
```
