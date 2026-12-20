## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] semicolon[17,18] ident[18,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="overflow-x" name[2,12] value[13,17]
      value: Ident[13,17] value="auto"
    declarations[1]: Declaration[18,33] name="overflow-y" name[18,28] value[29,33]
      value: Ident[29,33] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow-x: auto;
  overflow-y: auto;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:auto}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{overflow:auto}
```

## prints {"mode":"copy"}: code

```
a{overflow-x:auto;overflow-y:auto}
```
