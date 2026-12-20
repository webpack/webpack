## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,18]number right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="scale" name[2,7] value[8,18]
      value: Number[8,18] value=0.166666667 value[8,18]
```

## prints {"mode":"beautify"}: code

```
a {
  scale: 0.166666667;
}

```

## prints {"mode":"minify"}: code

```
a{scale:.166666667}
```

## prints {"mode":"copy"}: code

```
a{scale:.166666667}
```
