## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,12]number right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="order" name[2,7] value[8,12]
      value: Number[8,12] value=-1 value[8,12]
```

## prints {"mode":"beautify"}: code

```
a {
  order: -1.0;
}

```

## prints {"mode":"minify"}: code

```
a{order:-1e0}
```

## prints {"mode":"copy"}: code

```
a{order:-1e0}
```
