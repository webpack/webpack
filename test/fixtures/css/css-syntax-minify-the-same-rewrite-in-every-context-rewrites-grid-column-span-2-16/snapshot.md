## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,22] colon[22,23] ident[23,27] whitespace[27,28] number[28,29]integer delim[29,30] number[30,31]integer semicolon[31,32] ident[32,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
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
      declarations[0]: Declaration[11,31] name="grid-column" name[11,22] value[23,31]
        value[0]: Ident[23,27] value="span"
        value[1]: Whitespace[27,28] value=" "
        value[2]: Number[28,29] value=2 integer value[28,29]
        value[3]: Delim[29,30] value="/"
        value[4]: Number[30,31] value=3 integer value[30,31]
      declarations[1]: Declaration[32,51] name="grid-column-start" name[32,49] value[50,51]
        value: Number[50,51] value=1 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    grid-column: span 2/3;
    grid-column-start: 1;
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
.p{&:hover{grid-column:span 2/3;grid-column-start:1}}
```
