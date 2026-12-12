## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,18|9,16|16,18]number semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="top" name[4,7] value[9,18]
      value: Dimension[9,18] name="px" value=100.01 name[16,18] value[9,16]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 100.010px;
}
```

## prints {"mode":"minify"}: code

```
a{top:100.01px}
```

## prints {"mode":"copy"}: code

```
a { top: 100.010px; }
```
