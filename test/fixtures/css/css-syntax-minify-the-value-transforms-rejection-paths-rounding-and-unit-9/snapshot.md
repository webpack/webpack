## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] percentage[4,7|4,6]integer right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="x" name[2,3] value[4,7]
      value: Percentage[4,7] value=50 integer value[4,6]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 50%;
}

```

## prints {"mode":"minify"}: code

```
a{x:50%}
```

## prints {"mode":"copy"}: code

```
a{x:50%}
```
