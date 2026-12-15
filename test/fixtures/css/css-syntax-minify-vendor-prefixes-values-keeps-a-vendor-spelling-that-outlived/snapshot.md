## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,19] semicolon[19,20] ident[20,30] colon[30,31] ident[31,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="text-align" name[2,12] value[13,19]
      value: Ident[13,19] value="center"
    declarations[1]: Declaration[20,45] name="text-align" name[20,30] value[31,45]
      value: Ident[31,45] value="-webkit-center"
```

## prints {"mode":"beautify"}: code

```
a {
  text-align: center;
  text-align: -webkit-center;
}

```

## prints {"mode":"minify"}: code

```
a{text-align:center;text-align:-webkit-center}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{text-align:center;text-align:-webkit-center}
```

## prints {"mode":"copy"}: code

```
a{text-align:center;text-align:-webkit-center}
```
