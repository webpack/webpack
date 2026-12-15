## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] percentage[8,20|8,19]number right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="scale" name[2,7] value[8,20]
      value: Percentage[8,20] value=16.66666667 value[8,19]
```

## prints {"mode":"beautify"}: code

```
a {
  scale: 16.66666667%;
}

```

## prints {"mode":"minify"}: code

```
a{scale:.166666667}
```

## prints {"mode":"copy"}: code

```
a{scale:16.66666667%}
```
