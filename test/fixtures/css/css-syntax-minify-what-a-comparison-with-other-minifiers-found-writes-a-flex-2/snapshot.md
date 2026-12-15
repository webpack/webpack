## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] percentage[7,11|7,10]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="flex" name[2,6] value[7,11]
      value: Percentage[7,11] value=100 integer value[7,10]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 100%;
}

```

## prints {"mode":"minify"}: code

```
a{flex:100%}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{flex:100%}
```

## prints {"mode":"copy"}: code

```
a{flex:100%}
```
