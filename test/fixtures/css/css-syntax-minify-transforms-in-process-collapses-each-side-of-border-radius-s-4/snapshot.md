## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] percentage[16,19|16,18]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="border-radius" name[2,15] value[16,19]
      value: Percentage[16,19] value=50 integer value[16,18]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 50%;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:50%}
```

## prints {"mode":"copy"}: code

```
a{border-radius:50%}
```
