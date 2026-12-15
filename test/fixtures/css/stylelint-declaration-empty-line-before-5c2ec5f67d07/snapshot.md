## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer semicolon[17,18] whitespace[18,21] ident[21,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] whitespace[33,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
length 452, sha256 18457c720264e82e
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,17] name="top" name[8,11] va
…
alue=15 integer name[15,17] value[13,15]
    declarations[1]: Declaration[21,32] name="bottom" name[21,27] value[29,32]
      value: Dimension[29,32] name="px" value=5 integer name[30,32] value[29,30]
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
"a {\r\n\r\n top: 15px;\r\n bottom: 5px;\r\n}"
```
