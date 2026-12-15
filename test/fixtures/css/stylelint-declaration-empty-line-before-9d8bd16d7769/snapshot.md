## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer semicolon[17,18] whitespace[18,23] ident[23,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] whitespace[35,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
length 452, sha256 2556e3d16fec12d3
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,17] name="top" name[8,11] va
…
alue=15 integer name[15,17] value[13,15]
    declarations[1]: Declaration[23,34] name="bottom" name[23,29] value[31,34]
      value: Dimension[31,34] name="px" value=5 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;

  bottom: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px;bottom:5px}
```

## prints {"mode":"copy"}: code

```
"a {\r\n\r\n top: 15px;\r\n\r\n bottom: 5px;\r\n}"
```
