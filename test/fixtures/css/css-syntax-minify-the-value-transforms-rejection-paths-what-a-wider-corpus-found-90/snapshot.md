## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,21]number right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="opacity" name[2,9] value[10,21]
      value: Number[10,21] value=0.3333333333 value[10,21]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 0.3333333333;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.333333333}
```

## prints {"mode":"copy"}: code

```
a{opacity:.3333333333}
```
