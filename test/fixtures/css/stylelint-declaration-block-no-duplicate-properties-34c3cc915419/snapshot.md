## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer semicolon[19,20] whitespace[20,21] ident[21,32] colon[32,33] whitespace[33,34] number[34,37]integer semicolon[37,38] whitespace[38,39] ident[39,48] colon[48,49] whitespace[49,50] dimension[50,54|50,51|51,54]integer semicolon[54,55] whitespace[55,56] ident[56,61] colon[61,62] whitespace[62,63] ident[63,66] semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[2,69]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,19] name="font-size" name[4,13] value[15,19]
      value: Dimension[15,19] name="px" value=16 integer name[17,19] value[15,17]
    declarations[1]: Declaration[21,37] name="font-weight" name[21,32] value[34,37]
      value: Number[34,37] value=400 integer value[34,37]
    declarations[2]: Declaration[39,54] name="font-size" name[39,48] value[50,54]
      value: Dimension[50,54] name="rem" value=1 integer name[51,54] value[50,51]
    declarations[3]: Declaration[56,66] name="color" name[56,61] value[63,66]
      value: Ident[63,66] value="red"
```

## prints {"mode":"beautify"}: code

```
p {
  font-size: 16px;
  font-weight: 400;
  font-size: 1rem;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
p{color:red;font-size:16px;font-weight:400;font-size:1rem}
```

## prints {"mode":"copy"}: code

```
p { font-size: 16px; font-weight: 400; font-size: 1rem; color: red; }
```
