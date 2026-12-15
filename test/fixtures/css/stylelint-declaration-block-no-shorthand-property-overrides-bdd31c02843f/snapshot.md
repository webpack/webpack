## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] ident[23,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer whitespace[34,35] ident[35,40] whitespace[40,41] ident[41,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,21] name="border-color" name[4,16] value[18,21]
      value: Ident[18,21] value="red"
    declarations[1]: Declaration[23,46] name="border" name[23,29] value[31,46]
      value[0]: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
      value[1]: Whitespace[34,35] value=" "
      value[2]: Ident[35,40] value="solid"
      value[3]: Whitespace[40,41] value=" "
      value[4]: Ident[41,46] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: red;
  border: 1px solid black;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:red;border:1px solid#000}
```

## prints {"mode":"copy"}: code

```
a { border-color: red; border: 1px solid black; }
```
