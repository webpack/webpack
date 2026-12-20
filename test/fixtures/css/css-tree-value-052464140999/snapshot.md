## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] percentage[4,8|4,7]integer right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="p" name[2,3] value[4,8]
      value: Percentage[4,8] value=-50 integer value[4,7]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -50%;
}

```

## prints {"mode":"minify"}: code

```
a{p:-50%}
```

## prints {"mode":"copy"}: code

```
a{p:-50%}
```
