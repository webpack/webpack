## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,17|14,15|15,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="line-height" name[2,13] value[14,17]
      value: Dimension[14,17] name="px" value=2 integer name[15,17] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{line-height:2px}
```

## prints {"mode":"copy"}: code

```
a{line-height:2px}
```
