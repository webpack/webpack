## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] semicolon[17,18] ident[18,28] colon[28,29] ident[29,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="overflow-x" name[2,12] value[13,17]
      value: Ident[13,17] value="auto"
    declarations[1]: Declaration[18,35] name="overflow-y" name[18,28] value[29,35]
      value: Ident[29,35] value="hidden"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow-x: auto;
  overflow-y: hidden;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:auto hidden}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 67"]}}: code

```
a{overflow-x:auto;overflow-y:hidden}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{overflow-x:auto;overflow-y:hidden}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 68"]}}: code

```
a{overflow:auto hidden}
```

## prints {"mode":"copy"}: code

```
a{overflow-x:auto;overflow-y:hidden}
```
