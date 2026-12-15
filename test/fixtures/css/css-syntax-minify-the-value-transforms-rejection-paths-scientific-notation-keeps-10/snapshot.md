## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,13]number right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="z-index" name[2,9] value[10,13]
      value: Number[10,13] value=0 value[10,13]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: 0e3;
}

```

## prints {"mode":"minify"}: code

```
a{z-index:0e0}
```

## prints {"mode":"copy"}: code

```
a{z-index:0e3}
```
