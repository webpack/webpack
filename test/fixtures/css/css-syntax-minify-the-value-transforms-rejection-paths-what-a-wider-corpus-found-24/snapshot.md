## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] percentage[8,19|8,18]number right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="width" name[2,7] value[8,19]
      value: Percentage[8,19] value=66.8627451 value[8,18]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 66.8627451%;
}

```

## prints {"mode":"minify"}: code

```
a{width:66.8627451%}
```

## prints {"mode":"copy"}: code

```
a{width:66.8627451%}
```
