## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] dimension[17,21|17,18|18,21]integer whitespace[21,22] ident[22,27] whitespace[27,28] hash[28,32|29,32]# semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="border-left" name[4,15] value[17,32]
      value[0]: Dimension[17,21] name="rem" value=1 integer name[18,21] value[17,18]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,27] value="solid"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Hash[28,32] value="ccc" id name[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  border-left: 1rem solid #ccc;
}

```

## prints {"mode":"minify"}: code

```
a{border-left:1rem solid#ccc}
```

## prints {"mode":"copy"}: code

```
a { border-left: 1rem solid #ccc; }
```
