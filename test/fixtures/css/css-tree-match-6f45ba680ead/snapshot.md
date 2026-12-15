## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,7|4,5|5,7]integer right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="p" name[2,3] value[4,7]
      value: Dimension[4,7] name="CM" value=1 integer name[5,7] value[4,5]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1cm;
}

```

## prints {"mode":"minify"}: code

```
a{p:1cm}
```

## prints {"mode":"copy"}: code

```
a{p:1CM}
```
