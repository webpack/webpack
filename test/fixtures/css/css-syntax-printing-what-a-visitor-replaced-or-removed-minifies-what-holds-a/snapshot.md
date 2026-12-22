## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,21] colon[21,22] hash[22,26|23,26]# right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,35] colon[35,36] number[36,37]integer semicolon[37,38] ident[38,48] colon[48,49] dimension[49,52|49,50|50,52]integer right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,26] name="margin-top" name[11,21] value[22,26]
      value: Hash[22,26] value="f00" id name[23,26]
  rules[1]: QualifiedRule[27,53] block[28,53]
    prelude: Ident[27,28] value="b"
    declarations[0]: Declaration[29,37] name="margin" name[29,35] value[36,37]
      value: Number[36,37] value=0 integer value[36,37]
    declarations[1]: Declaration[38,52] name="margin-top" name[38,48] value[49,52]
      value: Dimension[49,52] name="px" value=1 integer name[50,52] value[49,50]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
  margin-top: #f00;
}
b {
  margin: 0;
  margin-top: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0;margin-top:red}b{margin:1px 0 0}
```

## prints {"mode":"copy"}: code

```
a{margin:0;margin-top:#f00}b{margin:0;margin-top:1px}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"1px"}]}}: code

```
a,b{margin:1px 0 0}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"1px"}]}}: visits

```
Hash[22,26] !replace
```
