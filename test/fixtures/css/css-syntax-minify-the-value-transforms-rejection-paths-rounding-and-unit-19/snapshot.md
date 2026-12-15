## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,18|4,16|16,18]number right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Dimension[4,18] name="px" value=1.0000000001 name[16,18] value[4,16]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1.0000000001px;
}

```

## prints {"mode":"minify"}: code

```
a{x:1px}
```

## prints {"mode":"copy"}: code

```
a{x:1.0000000001px}
```
