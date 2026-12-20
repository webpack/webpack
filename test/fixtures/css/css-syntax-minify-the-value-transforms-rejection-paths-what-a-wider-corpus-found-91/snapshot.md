## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,20]number right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="opacity" name[2,9] value[10,20]
      value: Number[10,20] value=0.333333333 value[10,20]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 0.333333333;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.333333333}
```

## prints {"mode":"copy"}: code

```
a{opacity:.333333333}
```
