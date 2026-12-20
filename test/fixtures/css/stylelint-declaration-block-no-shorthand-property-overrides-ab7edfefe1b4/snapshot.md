## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] ident[24,30] colon[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] ident[36,41] whitespace[41,42] ident[42,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="border-width" name[4,16] value[18,22]
      value: Dimension[18,22] name="px" value=20 integer name[20,22] value[18,20]
    declarations[1]: Declaration[24,47] name="border" name[24,30] value[32,47]
      value[0]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
      value[1]: Whitespace[35,36] value=" "
      value[2]: Ident[36,41] value="solid"
      value[3]: Whitespace[41,42] value=" "
      value[4]: Ident[42,47] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  border-width: 20px;
  border: 1px solid black;
}

```

## prints {"mode":"minify"}: code

```
a{border-width:20px;border:1px solid#000}
```

## prints {"mode":"copy"}: code

```
a { border-width: 20px; border: 1px solid black; }
```
