## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] number[14,15]integer delim[15,16] number[16,17]integer delim[17,18] number[18,19]integer semicolon[19,20] ident[20,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="grid-column" name[2,13] value[14,19]
      value[0]: Number[14,15] value=1 integer value[14,15]
      value[1]: Delim[15,16] value="/"
      value[2]: Number[16,17] value=2 integer value[16,17]
      value[3]: Delim[17,18] value="/"
      value[4]: Number[18,19] value=3 integer value[18,19]
    declarations[1]: Declaration[20,37] name="grid-column-end" name[20,35] value[36,37]
      value: Number[36,37] value=4 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-column: 1/2/3;
  grid-column-end: 4;
}

```

## prints {"mode":"minify"}: code

```
a{grid-column:1/2/3;grid-column-end:4}
```

## prints {"mode":"copy"}: code

```
a{grid-column:1/2/3;grid-column-end:4}
```
