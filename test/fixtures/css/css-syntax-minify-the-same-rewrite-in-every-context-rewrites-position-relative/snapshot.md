## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,11] colon[11,12] ident[12,20] semicolon[20,21] ident[21,28] colon[28,29] ident[29,34] semicolon[34,35] ident[35,41] colon[41,42] ident[42,49] semicolon[49,50] ident[50,61] colon[61,62] number[62,63]integer right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,20] name="position" name[3,11] value[12,20]
      value: Ident[12,20] value="relative"
    declarations[1]: Declaration[21,34] name="display" name[21,28] value[29,34]
      value: Ident[29,34] value="block"
    declarations[2]: Declaration[35,49] name="cursor" name[35,41] value[42,49]
      value: Ident[42,49] value="pointer"
    declarations[3]: Declaration[50,63] name="line-height" name[50,61] value[62,63]
      value: Number[62,63] value=0 integer value[62,63]
```

## prints {"mode":"beautify"}: code

```
.a {
  position: relative;
  display: block;
  cursor: pointer;
  line-height: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{cursor:pointer;line-height:0;display:block;position:relative}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{cursor:pointer;line-height:0;display:block;position:relative}
```

## prints {"mode":"copy"}: code

```
.a{position:relative;display:block;cursor:pointer;line-height:0}
```
