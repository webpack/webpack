## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer semicolon[19,20] whitespace[20,21] ident[21,30] colon[30,31] whitespace[31,32] dimension[32,36|32,33|33,36]integer semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,19] name="font-size" name[4,13] value[15,19]
      value: Dimension[15,19] name="px" value=16 integer name[17,19] value[15,17]
    declarations[1]: Declaration[21,36] name="font-size" name[21,30] value[32,36]
      value: Dimension[32,36] name="rem" value=1 integer name[33,36] value[32,33]
```

## prints {"mode":"beautify"}: code

```
p {
  font-size: 16px;
  font-size: 1rem;
}

```

## prints {"mode":"minify"}: code

```
p{font-size:16px;font-size:1rem}
```

## prints {"mode":"copy"}: code

```
p { font-size: 16px; font-size: 1rem; }
```
