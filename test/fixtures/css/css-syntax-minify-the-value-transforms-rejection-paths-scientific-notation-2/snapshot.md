## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] number[14,19]number right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="line-height" name[2,13] value[14,19]
      value: Number[14,19] value=2.5 value[14,19]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: 2.5e0;
}
```

## prints {"mode":"minify"}: code

```
a{line-height:2.5}
```

## prints {"mode":"copy"}: code

```
a{line-height:2.5e0}
```
