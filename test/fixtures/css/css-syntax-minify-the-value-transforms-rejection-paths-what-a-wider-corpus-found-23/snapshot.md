## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] percentage[8,23|8,22]number right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="width" name[2,7] value[8,23]
      value: Percentage[8,23] value=66.86274509804 value[8,22]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 66.86274509804%;
}

```

## prints {"mode":"minify"}: code

```
a{width:66.8627451%}
```

## prints {"mode":"copy"}: code

```
a{width:66.86274509804%}
```
