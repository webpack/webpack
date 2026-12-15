## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] percentage[8,10|8,9]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="scale" name[2,7] value[8,10]
      value: Percentage[8,10] value=5 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  scale: 5%;
}

```

## prints {"mode":"minify"}: code

```
a{scale:5%}
```

## prints {"mode":"copy"}: code

```
a{scale:5%}
```
