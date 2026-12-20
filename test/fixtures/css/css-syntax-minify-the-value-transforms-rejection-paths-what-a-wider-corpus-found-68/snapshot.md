## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,21|8,19|19,21]number right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="width" name[2,7] value[8,21]
      value: Dimension[8,21] name="em" value=0.3333333333 name[19,21] value[8,19]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 0.3333333333em;
}

```

## prints {"mode":"minify"}: code

```
a{width:.333333333em}
```

## prints {"mode":"copy"}: code

```
a{width:.3333333333em}
```
