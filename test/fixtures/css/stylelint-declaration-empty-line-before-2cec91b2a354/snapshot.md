## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,21] ident[21,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] whitespace[33,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
length 451, sha256 7dbe3ff1f79cc72d
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,15] name="top" name[6,9] val
…
alue=15 integer name[13,15] value[11,13]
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
"a {\r\n top: 15px;\r\n\r\n bottom: 5px;\r\n}"
```
