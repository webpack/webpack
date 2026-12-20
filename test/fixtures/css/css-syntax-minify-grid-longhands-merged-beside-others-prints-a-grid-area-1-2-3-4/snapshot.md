## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer delim[13,14] number[14,15]integer delim[15,16] number[16,17]integer delim[17,18] number[18,19]integer semicolon[19,20] ident[20,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="grid-area" name[2,11] value[12,19]
      value[0]: Number[12,13] value=1 integer value[12,13]
      value[1]: Delim[13,14] value="/"
      value[2]: Number[14,15] value=2 integer value[14,15]
      value[3]: Delim[15,16] value="/"
      value[4]: Number[16,17] value=3 integer value[16,17]
      value[5]: Delim[17,18] value="/"
      value[6]: Number[18,19] value=4 integer value[18,19]
    declarations[1]: Declaration[20,34] name="grid-row-end" name[20,32] value[33,34]
      value: Number[33,34] value=5 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: 1/2/3/4;
  grid-row-end: 5;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:1/2/5/4}
```

## prints {"mode":"copy"}: code

```
a{grid-area:1/2/3/4;grid-row-end:5}
```
