## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] ident[21,26] whitespace[26,27] hash[27,31|28,31]# semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="border-left" name[4,15] value[17,31]
      value[0]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,26] value="solid"
      value[3]: Whitespace[26,27] value=" "
      value[4]: Hash[27,31] value="ccc" id name[28,31]
```

## prints {"mode":"beautify"}: code

```
a {
  border-left: 1px solid #ccc;
}

```

## prints {"mode":"minify"}: code

```
a{border-left:1px solid#ccc}
```

## prints {"mode":"copy"}: code

```
a { border-left: 1px solid #ccc; }
```
