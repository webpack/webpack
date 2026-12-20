## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] number[14,25]number right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="line-height" name[2,13] value[14,25]
      value: Number[14,25] value=1.421052632 value[14,25]
```

## prints {"mode":"beautify"}: code

```
a {
  line-height: 1.421052632;
}

```

## prints {"mode":"minify"}: code

```
a{line-height:1.421052632}
```

## prints {"mode":"copy"}: code

```
a{line-height:1.421052632}
```
