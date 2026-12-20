## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="font-stretch" name[2,14] value[15,24]
      value: Ident[15,24] value="condensed"
```

## prints {"mode":"beautify"}: code

```
a {
  font-stretch: condensed;
}

```

## prints {"mode":"minify"}: code

```
a{font-stretch:75%}
```

## prints {"mode":"copy"}: code

```
a{font-stretch:condensed}
```
