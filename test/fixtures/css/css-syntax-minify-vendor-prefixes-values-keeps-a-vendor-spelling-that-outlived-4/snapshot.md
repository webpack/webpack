## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="text-align" name[2,12] value[13,19]
      value: Ident[13,19] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  text-align: center;
}

```

## prints {"mode":"minify"}: code

```
a{text-align:center}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{text-align:center}
```

## prints {"mode":"copy"}: code

```
a{text-align:center}
```
