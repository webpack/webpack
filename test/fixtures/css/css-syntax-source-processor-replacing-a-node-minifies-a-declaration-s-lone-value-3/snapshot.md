## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="margin" name[2,8] value[9,12]
      value: Dimension[9,12] name="px" value=0 integer name[10,12] value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0}
```

## prints {"mode":"copy"}: code

```
a{margin:0px}
```

## prints {"mode":"minify","visit":{"types":["Dimension"],"exit":false,"at":[{"type":"Dimension","do":"replace","with":"0em"}]}}: code

```
a{margin:0}
```

## prints {"mode":"minify","visit":{"types":["Dimension"],"exit":false,"at":[{"type":"Dimension","do":"replace","with":"0em"}]}}: visits

```
Dimension[9,12] !replace
Dimension[13,16]
```
