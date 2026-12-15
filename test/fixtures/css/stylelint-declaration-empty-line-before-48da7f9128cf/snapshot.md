## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,19] ident[19,25] colon[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
length 451, sha256 3850309d921b3a08
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,14] name="top" name[6,9] val
…
alue=15 integer name[12,14] value[10,12]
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
"a {\n\n top:15px; \r\n bottom: 5px;}"
```
