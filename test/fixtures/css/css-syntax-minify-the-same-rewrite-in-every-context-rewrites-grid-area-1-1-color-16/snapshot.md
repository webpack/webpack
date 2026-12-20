## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,20] colon[20,21] number[21,22]integer delim[22,23] number[23,24]integer semicolon[24,25] ident[25,30] colon[30,31] ident[31,34] semicolon[34,35] ident[35,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,52] block[10,52]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,24] name="grid-area" name[11,20] value[21,24]
        value[0]: Number[21,22] value=1 integer value[21,22]
        value[1]: Delim[22,23] value="/"
        value[2]: Number[23,24] value=1 integer value[23,24]
      declarations[1]: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
      declarations[2]: Declaration[35,51] name="grid-row-start" name[35,49] value[50,51]
        value: Number[50,51] value=2 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{grid-area:1/1;color:red;grid-row-start:2}}
```
