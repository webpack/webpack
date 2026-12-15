## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] percentage[10,16|10,15]number right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="opacity" name[2,9] value[10,16]
      value: Percentage[10,16] value=33.33 value[10,15]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 33.33%;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.3333}
```

## prints {"mode":"copy"}: code

```
a{opacity:33.33%}
```
