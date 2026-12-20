## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] number[14,24]number right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="line-height" name[2,13] value[14,24]
      value: Number[14,24] value=1.42857143 value[14,24]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: 1.42857143;
}

```

## prints {"mode":"minify"}: code

```
a{line-height:1.42857143}
```

## prints {"mode":"copy"}: code

```
a{line-height:1.42857143}
```
