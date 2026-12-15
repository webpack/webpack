## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] percentage[6,9|6,8]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="--l" name[2,5] value[6,9]
      value: Percentage[6,9] value=96 integer value[6,8]
```

## prints {"mode":"beautify"}: code

```
a {
  --l: 96%;
}

```

## prints {"mode":"minify"}: code

```
a{--l:96%}
```

## prints {"mode":"copy"}: code

```
a{--l:96%}
```
