## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] delim[4,5] dimension[5,8|5,7|7,8]integer right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="p" name[2,3] value[4,8]
      value[0]: Delim[4,5] value="-"
      value[1]: Dimension[5,8] name="n" value=2 integer name[7,8] value[5,7]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -+2n;
}

```

## prints {"mode":"minify"}: code

```
a{p:-/**/2n}
```

## prints {"mode":"copy"}: code

```
a{p:-+2n}
```
