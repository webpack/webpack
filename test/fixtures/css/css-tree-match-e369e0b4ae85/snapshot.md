## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,12]number right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value: Number[4,12] value=-123.456 value[4,12]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -123.456;
}

```

## prints {"mode":"minify"}: code

```
a{p:-123.456}
```

## prints {"mode":"copy"}: code

```
a{p:-123.456}
```
