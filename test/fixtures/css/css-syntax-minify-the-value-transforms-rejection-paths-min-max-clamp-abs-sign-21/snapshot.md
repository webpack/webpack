## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,15|10,14] dimension[15,18|15,16|16,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="z-index" name[2,9] value[10,19]
      value: Function[10,19] name="sign" name[10,14]
        value: Dimension[15,18] name="px" value=0 integer name[16,18] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: sign(0px);
}

```

## prints {"mode":"minify"}: code

```
a{z-index:calc(0)}
```

## prints {"mode":"copy"}: code

```
a{z-index:sign(0px)}
```
