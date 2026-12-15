## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer semicolon[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] ident[28,31] semicolon[31,32] whitespace[32,33] ident[33,42] colon[42,43] whitespace[43,44] dimension[44,48|44,45|45,48]integer semicolon[48,49] whitespace[49,50] ident[50,55] colon[55,56] whitespace[56,57] ident[57,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,19] name="font-size" name[4,13] value[15,19]
      value: Dimension[15,19] name="px" value=16 integer name[17,19] value[15,17]
    declarations[1]: Declaration[21,31] name="color" name[21,26] value[28,31]
      value: Ident[28,31] value="red"
    declarations[2]: Declaration[33,48] name="font-size" name[33,42] value[44,48]
      value: Dimension[44,48] name="rem" value=1 integer name[45,48] value[44,45]
    declarations[3]: Declaration[50,61] name="color" name[50,55] value[57,61]
      value: Ident[57,61] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: 16px;
  color: red;
  font-size: 1rem;
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:blue;font-size:16px;font-size:1rem}
```

## prints {"mode":"copy"}: code

```
a { font-size: 16px; color: red; font-size: 1rem; color: blue; }
```
