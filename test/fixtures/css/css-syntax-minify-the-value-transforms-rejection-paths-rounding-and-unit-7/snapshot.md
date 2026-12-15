## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,17|4,15|15,17]number right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="x" name[2,3] value[4,17]
      value: Dimension[4,17] name="px" value=33333.33333 name[15,17] value[4,15]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 33333.33333px;
}

```

## prints {"mode":"minify"}: code

```
a{x:33333.33333px}
```

## prints {"mode":"copy"}: code

```
a{x:33333.33333px}
```
