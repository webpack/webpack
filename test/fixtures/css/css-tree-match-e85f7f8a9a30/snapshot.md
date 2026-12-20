## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] ident[5,8] right-parenthesis[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value: SimpleBlock[4,9] value="("
        value: Ident[5,8] value="bar"
```

## prints {"mode":"beautify"}: code

```
a {
  p: (bar);
}

```

## prints {"mode":"minify"}: code

```
a{p:(bar)}
```

## prints {"mode":"copy"}: code

```
a{p:(bar)}
```
