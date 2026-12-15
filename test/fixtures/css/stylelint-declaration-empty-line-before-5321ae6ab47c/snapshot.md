## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,5] ident[5,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,20] ident[20,26] colon[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
length 406, sha256 408c45693b6051e1
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[5,14] name="top" name[5,8] value[10,14]
      value: Dimension[10,14] name=
…
alue=15 integer name[12,14] value[10,12]
    declarations[1]: Declaration[20,31] name="bottom" name[20,26] value[28,31]
      value: Dimension[28,31] name="px" value=5 integer name[29,31] value[28,29]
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
"a{\n\n top: 15px;\r\n\r\n bottom: 5px;}"
```
