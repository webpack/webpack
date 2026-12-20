## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="padding" name[4,11] value[13,17]
      value: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:10px}
```

## prints {"mode":"copy"}: code

```
a { padding: 10px; }
```
