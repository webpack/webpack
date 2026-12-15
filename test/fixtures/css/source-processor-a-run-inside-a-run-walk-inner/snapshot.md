## tokenizes: tokens

```
ident[0,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,15] whitespace[15,16] colon[16,17] whitespace[17,18] ident[18,22] whitespace[22,23] semicolon[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[3,36]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[5,23] name="list-style" name[5,15] value[18,22]
      value: Ident[18,22] value="none"
    declarations[1]: Declaration[25,35] name="gap" name[25,28] value[31,34]
      value: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
ul {
  list-style: none;
  gap: 1px;
}

```

## prints {"mode":"minify"}: code

```
ul{gap:1px;list-style:none}
```

## prints {"mode":"copy"}: code

```
ul { list-style : none ; gap : 1px }
```
