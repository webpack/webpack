## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer semicolon[19,20] whitespace[20,21] ident[21,30] colon[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer whitespace[36,37] delim[37,38] ident[38,47] semicolon[47,48] whitespace[48,49] ident[49,60] colon[60,61] whitespace[61,62] number[62,65]integer semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,19] name="font-size" name[4,13] value[15,19]
      value: Dimension[15,19] name="px" value=16 integer name[17,19] value[15,17]
    declarations[1]: Declaration[21,47] name="font-size" important name[21,30] value[32,36]
      value: Dimension[32,36] name="px" value=16 integer name[34,36] value[32,34]
    declarations[2]: Declaration[49,65] name="font-weight" name[49,60] value[62,65]
      value: Number[62,65] value=400 integer value[62,65]
```

## prints {"mode":"beautify"}: code

```
p {
  font-size: 16px;
  font-size: 16px !important;
  font-weight: 400;
}

```

## prints {"mode":"minify"}: code

```
p{font-size:16px!important;font-weight:400}
```

## prints {"mode":"copy"}: code

```
p { font-size: 16px; font-size: 16px !important; font-weight: 400; }
```
