## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] ident[13,20] semicolon[20,21] ident[21,32] colon[32,33] number[33,34]integer semicolon[34,35] ident[35,42] colon[42,43] ident[43,48] semicolon[48,49] ident[49,57] colon[57,58] ident[58,66] right-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,67] block[5,67]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,20] name="cursor" name[6,12] value[13,20]
        value: Ident[13,20] value="pointer"
      declarations[1]: Declaration[21,34] name="line-height" name[21,32] value[33,34]
        value: Number[33,34] value=0 integer value[33,34]
      declarations[2]: Declaration[35,48] name="display" name[35,42] value[43,48]
        value: Ident[43,48] value="block"
      declarations[3]: Declaration[49,66] name="position" name[49,57] value[58,66]
        value: Ident[58,66] value="relative"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    cursor: pointer;
    line-height: 0;
    display: block;
    position: relative;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```

## prints {"mode":"copy"}: code

```
.p{.a{cursor:pointer;line-height:0;display:block;position:relative}}
```
