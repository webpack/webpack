## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="font-stretch" name[2,14] value[15,29]
      value: Ident[15,29] value="semi-condensed"
```

## prints {"mode":"beautify"}: code

```
a {
  font-stretch: semi-condensed;
}

```

## prints {"mode":"minify"}: code

```
a{font-stretch:87.5%}
```

## prints {"mode":"copy"}: code

```
a{font-stretch:semi-condensed}
```
