## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="font-stretch" name[2,14] value[15,30]
      value: Ident[15,30] value="ultra-condensed"
```

## prints {"mode":"beautify"}: code

```
a {
  font-stretch: ultra-condensed;
}

```

## prints {"mode":"minify"}: code

```
a{font-stretch:50%}
```

## prints {"mode":"copy"}: code

```
a{font-stretch:ultra-condensed}
```
