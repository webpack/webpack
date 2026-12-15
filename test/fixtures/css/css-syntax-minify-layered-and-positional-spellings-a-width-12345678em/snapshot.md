## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,19|8,17|17,19]number right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="width" name[2,7] value[8,19]
      value: Dimension[8,19] name="em" value=0.12345678 name[17,19] value[8,17]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 0.12345678em;
}

```

## prints {"mode":"minify"}: code

```
a{width:.12345678em}
```

## prints {"mode":"copy"}: code

```
a{width:.12345678em}
```
