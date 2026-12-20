## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,15]number right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="z-index" name[2,9] value[10,15]
      value: Number[10,15] value=15 value[10,15]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: 1.5e1;
}

```

## prints {"mode":"minify"}: code

```
a{z-index:15e0}
```

## prints {"mode":"copy"}: code

```
a{z-index:1.5e1}
```
