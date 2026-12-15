## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,6|4,5|5,6]integer delim[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="p" name[2,3] value[4,7]
      value[0]: Dimension[4,6] name="e" value=1 integer name[5,6] value[4,5]
      value[1]: Delim[6,7] value="+"
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1e+;
}

```

## prints {"mode":"minify"}: code

```
a{p:1e+}
```

## prints {"mode":"copy"}: code

```
a{p:1e+}
```
