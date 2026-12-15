## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] percentage[10,12|10,11]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="opacity" name[2,9] value[10,12]
      value: Percentage[10,12] value=5 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 5%;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:5%}
```

## prints {"mode":"copy"}: code

```
a{opacity:5%}
```
