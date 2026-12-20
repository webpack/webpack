## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer whitespace[19,20] delim[20,21] ident[21,30] semicolon[30,31] whitespace[31,32] ident[32,43] colon[43,44] whitespace[44,45] number[45,48]integer semicolon[48,49] whitespace[49,50] ident[50,59] colon[59,60] whitespace[60,61] dimension[61,65|61,62|62,65]integer semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,30] name="font-size" important name[4,13] value[15,19]
      value: Dimension[15,19] name="px" value=16 integer name[17,19] value[15,17]
    declarations[1]: Declaration[32,48] name="font-weight" name[32,43] value[45,48]
      value: Number[45,48] value=400 integer value[45,48]
    declarations[2]: Declaration[50,65] name="font-size" name[50,59] value[61,65]
      value: Dimension[61,65] name="rem" value=1 integer name[62,65] value[61,62]
```

## prints {"mode":"beautify"}: code

```
p {
  font-size: 16px !important;
  font-weight: 400;
  font-size: 1rem;
}

```

## prints {"mode":"minify"}: code

```
p{font-size:16px!important;font-weight:400;font-size:1rem}
```

## prints {"mode":"copy"}: code

```
p { font-size: 16px !important; font-weight: 400; font-size: 1rem; }
```
