## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,27] semicolon[27,28] ident[28,38] colon[38,39] ident[39,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="text-align" name[2,12] value[13,27]
      value: Ident[13,27] value="-webkit-center"
    declarations[1]: Declaration[28,45] name="text-align" name[28,38] value[39,45]
      value: Ident[39,45] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  text-align: -webkit-center;
  text-align: center;
}

```

## prints {"mode":"minify"}: code

```
a{text-align:-webkit-center;text-align:center}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{text-align:center}
```

## prints {"mode":"copy"}: code

```
a{text-align:-webkit-center;text-align:center}
```
