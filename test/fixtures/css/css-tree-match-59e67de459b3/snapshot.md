## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,6|4,5|5,6]integer right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,6] name="p" name[2,3] value[4,6]
      value: Dimension[4,6] name="s" value=1 integer name[5,6] value[4,5]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1s;
}

```

## prints {"mode":"minify"}: code

```
a{p:1s}
```

## prints {"mode":"copy"}: code

```
a{p:1s}
```
