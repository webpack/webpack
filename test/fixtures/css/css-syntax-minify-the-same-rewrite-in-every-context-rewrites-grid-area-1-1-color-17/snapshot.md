## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] semicolon[20,21] ident[21,30] colon[30,31] number[31,32]integer delim[32,33] number[33,34]integer right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,35] block[10,35]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,20] name="color" name[11,16] value[17,20]
        value: Ident[17,20] value="red"
      declarations[1]: Declaration[21,34] name="grid-area" name[21,30] value[31,34]
        value[0]: Number[31,32] value=2 integer value[31,32]
        value[1]: Delim[32,33] value="/"
        value[2]: Number[33,34] value=1 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    color: red;
    grid-area: 2/1;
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
.p{&:hover{color:red;grid-area:2/1}}
```
