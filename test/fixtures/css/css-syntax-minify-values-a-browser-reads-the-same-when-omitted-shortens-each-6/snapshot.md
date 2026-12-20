## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] percentage[22,25|22,24]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="background-position" name[2,21] value[22,25]
      value: Percentage[22,25] value=10 integer value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 10%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:10%}
```

## prints {"mode":"copy"}: code

```
a{background-position:10%}
```
