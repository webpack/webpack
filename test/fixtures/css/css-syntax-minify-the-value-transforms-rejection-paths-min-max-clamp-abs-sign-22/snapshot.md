## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,15|10,14] dimension[15,19|15,17|17,19]integer right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="z-index" name[2,9] value[10,20]
      value: Function[10,20] name="sign" name[10,14]
        value: Dimension[15,19] name="px" value=-5 integer name[17,19] value[15,17]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: sign(-5px);
}

```

## prints {"mode":"minify"}: code

```
a{z-index:-1}
```

## prints {"mode":"copy"}: code

```
a{z-index:sign(-5px)}
```
