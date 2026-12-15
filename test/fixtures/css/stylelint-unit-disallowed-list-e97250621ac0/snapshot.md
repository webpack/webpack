## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="font-size" name[4,13] value[15,19]
      value: Dimension[15,19] name="pX" value=13 integer name[17,19] value[15,17]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: 13px;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:13px}
```

## prints {"mode":"copy"}: code

```
a { font-size: 13pX; }
```
