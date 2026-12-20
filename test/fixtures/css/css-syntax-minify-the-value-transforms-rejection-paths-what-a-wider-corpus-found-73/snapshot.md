## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,22|8,20|20,22]number right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="width" name[2,7] value[8,22]
      value: Dimension[8,22] name="em" value=0.05158730159 name[20,22] value[8,20]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 0.05158730159em;
}

```

## prints {"mode":"minify"}: code

```
a{width:.051587302em}
```

## prints {"mode":"copy"}: code

```
a{width:.05158730159em}
```
