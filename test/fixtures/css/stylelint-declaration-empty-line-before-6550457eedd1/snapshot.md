## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer semicolon[17,18] whitespace[18,19] ident[19,25] colon[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] whitespace[31,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
length 452, sha256 97f9c84d547c9670
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,17] name="top" name[8,11] va
…
alue=15 integer name[15,17] value[13,15]
    declarations[1]: Declaration[19,30] name="bottom" name[19,25] value[27,30]
      value: Dimension[27,30] name="px" value=5 integer name[28,30] value[27,28]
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
"a {\r\n\r\n top: 15px; bottom: 5px;\r\n}"
```
