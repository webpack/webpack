## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] number[23,24]integer delim[24,25] number[25,26]integer right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,27] block[10,27]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,26] name="grid-column" name[11,22] value[23,26]
        value[0]: Number[23,24] value=1 integer value[23,24]
        value[1]: Delim[24,25] value="/"
        value[2]: Number[25,26] value=3 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    grid-column: 1/3;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{grid-column:1/3}}
```
