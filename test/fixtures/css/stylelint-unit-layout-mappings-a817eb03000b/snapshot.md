## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="margin-top" name[4,14] value[16,19]
      value: Dimension[16,19] name="vb" value=0 integer name[17,19] value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 0vb;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:0}
```

## prints {"mode":"copy"}: code

```
a { margin-top: 0vb; }
```
