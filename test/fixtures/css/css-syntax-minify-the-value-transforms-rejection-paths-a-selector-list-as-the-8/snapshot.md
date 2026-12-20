## tokenizes: tokens

```
ident[0,2] comma[2,3] delim[3,4] ident[4,6] comma[6,7] ident[7,9] comma[9,10] delim[10,11] ident[11,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[13,20]
    prelude[0]: Ident[0,2] value="h6"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Delim[3,4] value="."
    prelude[3]: Ident[4,6] value="h6"
    prelude[4]: Comma[6,7] value=","
    prelude[5]: Ident[7,9] value="h5"
    prelude[6]: Comma[9,10] value=","
    prelude[7]: Delim[10,11] value="."
    prelude[8]: Ident[11,13] value="h5"
    declarations: Declaration[14,19] name="top" name[14,17] value[18,19]
      value: Number[18,19] value=0 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
h6,
.h6,
h5,
.h5 {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.h5,.h6,h5,h6{top:0}
```

## prints {"mode":"copy"}: code

```
h6,.h6,h5,.h5{top:0}
```
