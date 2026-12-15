## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer delim[13,14] number[14,15]integer delim[15,16] number[16,17]integer delim[17,18] number[18,19]integer delim[19,20] number[20,21]integer semicolon[21,22] ident[22,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="grid-area" name[2,11] value[12,21]
      value[0]: Number[12,13] value=1 integer value[12,13]
      value[1]: Delim[13,14] value="/"
      value[2]: Number[14,15] value=2 integer value[14,15]
      value[3]: Delim[15,16] value="/"
      value[4]: Number[16,17] value=3 integer value[16,17]
      value[5]: Delim[17,18] value="/"
      value[6]: Number[18,19] value=4 integer value[18,19]
      value[7]: Delim[19,20] value="/"
      value[8]: Number[20,21] value=5 integer value[20,21]
    declarations[1]: Declaration[22,36] name="grid-row-end" name[22,34] value[35,36]
      value: Number[35,36] value=5 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: 1/2/3/4/5;
  grid-row-end: 5;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:1/2/3/4/5;grid-row-end:5}
```

## prints {"mode":"copy"}: code

```
a{grid-area:1/2/3/4/5;grid-row-end:5}
```
