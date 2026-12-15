## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] percentage[7,10|7,9]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="flex" name[2,6] value[7,10]
      value: Percentage[7,10] value=33 integer value[7,9]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 33%;
}

```

## prints {"mode":"minify"}: code

```
a{flex:33%}
```

## prints {"mode":"copy"}: code

```
a{flex:33%}
```
