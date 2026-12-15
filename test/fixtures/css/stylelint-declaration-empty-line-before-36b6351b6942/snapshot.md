## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,13|9,11|11,13]integer semicolon[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,13] name="top" name[4,7] value[9,13]
      value: Dimension[9,13] name="px" value=15 integer name[11,13] value[9,11]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px}
```

## prints {"mode":"copy"}: code

```
a {
top: 15px;
}
```
