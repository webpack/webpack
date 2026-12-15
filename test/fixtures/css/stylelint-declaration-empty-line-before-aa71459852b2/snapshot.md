## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,7] ident[7,10] colon[10,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer semicolon[16,17] whitespace[17,20] ident[20,26] colon[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
length 407, sha256 b8f197cf7dc42578
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[7,16] name="top" name[7,10] value[12,16]
      value: Dimension[12,16] name
…
alue=15 integer name[14,16] value[12,14]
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
"a{\r\n\r\n top: 15px;\r\n bottom: 5px;}"
```
