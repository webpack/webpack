## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,20|8,18|18,20]number right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="width" name[2,7] value[8,20]
      value: Dimension[8,20] name="em" value=0.333333333 name[18,20] value[8,18]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 0.333333333em;
}

```

## prints {"mode":"minify"}: code

```
a{width:.333333333em}
```

## prints {"mode":"copy"}: code

```
a{width:.333333333em}
```
