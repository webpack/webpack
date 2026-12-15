## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] number[13,14]integer delim[14,15] number[15,16]integer semicolon[16,17] ident[17,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,41] colon[41,42] number[42,43]integer right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,16] name="grid-area" name[3,12] value[13,16]
      value[0]: Number[13,14] value=1 integer value[13,14]
      value[1]: Delim[14,15] value="/"
      value[2]: Number[15,16] value=1 integer value[15,16]
    declarations[1]: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
    declarations[2]: Declaration[27,43] name="grid-row-start" name[27,41] value[42,43]
      value: Number[42,43] value=2 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-area: 1/1;
  color: red;
  grid-row-start: 2;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;grid-area:2/1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{color:red;grid-area:2/1}
```

## prints {"mode":"copy"}: code

```
.a{grid-area:1/1;color:red;grid-row-start:2}
```
