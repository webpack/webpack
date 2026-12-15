## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] percentage[4,18|4,17]number right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Percentage[4,18] value=10.1885002107 value[4,17]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 10.1885002107%;
}

```

## prints {"mode":"minify"}: code

```
a{x:10.188500211%}
```

## prints {"mode":"copy"}: code

```
a{x:10.1885002107%}
```
