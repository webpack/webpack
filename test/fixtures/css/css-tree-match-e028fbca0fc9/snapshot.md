## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,8|4,5|5,8]integer right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="p" name[2,3] value[4,8]
      value: Dimension[4,8] name="rch" value=1 integer name[5,8] value[4,5]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1rch;
}

```

## prints {"mode":"minify"}: code

```
a{p:1rch}
```

## prints {"mode":"copy"}: code

```
a{p:1rch}
```
