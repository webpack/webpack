## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] percentage[4,9|4,8]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value: Percentage[4,9] value=-100 integer value[4,8]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -100%;
}

```

## prints {"mode":"minify"}: code

```
a{p:-100%}
```

## prints {"mode":"copy"}: code

```
a{p:-100%}
```
