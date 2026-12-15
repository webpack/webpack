## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,14|4,5|5,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value: Dimension[4,14] name="something" value=1 integer name[5,14] value[4,5]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1something;
}

```

## prints {"mode":"minify"}: code

```
a{p:1something}
```

## prints {"mode":"copy"}: code

```
a{p:1something}
```
