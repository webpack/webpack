## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] percentage[22,25|22,24]integer ident[25,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="background-position" name[2,21] value[22,29]
      value[0]: Percentage[22,25] value=50 integer value[22,24]
      value[1]: Ident[25,29] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 50%left;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:50%left}
```

## prints {"mode":"copy"}: code

```
a{background-position:50%left}
```
