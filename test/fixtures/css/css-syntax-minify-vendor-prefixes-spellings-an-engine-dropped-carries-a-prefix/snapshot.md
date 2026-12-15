## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,17|13,15|15,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="column-gap" name[2,12] value[13,17]
      value: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
```

## prints {"mode":"beautify"}: code

```
a {
  column-gap: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{column-gap:10px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{-webkit-column-gap:10px;column-gap:10px}
```

## prints {"mode":"copy"}: code

```
a{column-gap:10px}
```
