## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,17|9,15|15,17]number semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="top" name[4,7] value[9,17]
      value: Dimension[9,17] name="px" value=100 name[15,17] value[9,15]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 100.00px;
}
```

## prints {"mode":"minify"}: code

```
a{top:100px}
```

## prints {"mode":"copy"}: code

```
a { top: 100.00px; }
```
