## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] percentage[10,13|10,12]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="opacity" name[2,9] value[10,13]
      value: Percentage[10,13] value=50 integer value[10,12]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: 50%;
}

```

## prints {"mode":"minify"}: code

```
a{opacity:.5}
```

## prints {"mode":"copy"}: code

```
a{opacity:50%}
```
