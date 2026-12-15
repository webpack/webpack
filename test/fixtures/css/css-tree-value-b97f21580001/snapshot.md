## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,17|4,16] ident[17,18] right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="p" name[2,3] value[4,19]
      value: Function[4,19] name="-webkit-func" name[4,16]
        value: Ident[17,18] value="n"
```

## prints {"mode":"beautify"}: code

```
a {
  p: -webkit-func(n);
}

```

## prints {"mode":"minify"}: code

```
a{p:-webkit-func(n)}
```

## prints {"mode":"copy"}: code

```
a{p:-webkit-func(n)}
```
