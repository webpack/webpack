## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,14]number right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="z-index" name[2,9] value[10,14]
      value: Number[10,14] value=1000 value[10,14]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: 10e2;
}

```

## prints {"mode":"minify"}: code

```
a{z-index:1e3}
```

## prints {"mode":"copy"}: code

```
a{z-index:10E2}
```
