## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,5] ident[5,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,19] ident[19,25] colon[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
length 406, sha256 3ea869dedcaec604
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[5,14] name="top" name[5,8] value[10,14]
      value: Dimension[10,14] name=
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
"a{\n\n top: 15px;\n\r\n bottom: 5px;}"
```
