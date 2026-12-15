## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,24] semicolon[24,25] whitespace[25,26] ident[26,32] colon[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer whitespace[37,38] ident[38,43] whitespace[43,44] ident[44,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,24] name="border-style" name[4,16] value[18,24]
      value: Ident[18,24] value="dotted"
    declarations[1]: Declaration[26,49] name="border" name[26,32] value[34,49]
      value[0]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
      value[1]: Whitespace[37,38] value=" "
      value[2]: Ident[38,43] value="solid"
      value[3]: Whitespace[43,44] value=" "
      value[4]: Ident[44,49] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  border-style: dotted;
  border: 1px solid black;
}

```

## prints {"mode":"minify"}: code

```
a{border-style:dotted;border:1px solid#000}
```

## prints {"mode":"copy"}: code

```
a { border-style: dotted; border: 1px solid black; }
```
