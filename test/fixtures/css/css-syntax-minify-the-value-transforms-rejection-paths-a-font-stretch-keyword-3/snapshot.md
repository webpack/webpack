## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] percentage[15,18|15,17]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="font-stretch" name[2,14] value[15,18]
      value: Percentage[15,18] value=75 integer value[15,17]
```

## prints {"mode":"beautify"}: code

```
a {
  font-stretch: 75%;
}

```

## prints {"mode":"minify"}: code

```
a{font-stretch:75%}
```

## prints {"mode":"copy"}: code

```
a{font-stretch:75%}
```
