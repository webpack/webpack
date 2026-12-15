## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] number[13,14]integer delim[14,15] number[15,16]integer delim[16,17] number[17,18]integer delim[18,19] number[19,20]integer semicolon[20,21] ident[21,36] colon[36,37] ident[37,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,20] name="grid-area" name[3,12] value[13,20]
      value[0]: Number[13,14] value=1 integer value[13,14]
      value[1]: Delim[14,15] value="/"
      value[2]: Number[15,16] value=2 integer value[15,16]
      value[3]: Delim[16,17] value="/"
      value[4]: Number[17,18] value=3 integer value[17,18]
      value[5]: Delim[18,19] value="/"
      value[6]: Number[19,20] value=4 integer value[19,20]
    declarations[1]: Declaration[21,41] name="grid-column-end" name[21,36] value[37,41]
      value: Ident[37,41] value="auto"
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-area: 1/2/3/4;
  grid-column-end: auto;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-area:1/2/3}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{grid-area:1/2/3}
```

## prints {"mode":"copy"}: code

```
.a{grid-area:1/2/3/4;grid-column-end:auto}
```
