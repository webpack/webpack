## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,17] semicolon[17,18] ident[18,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="overflow" name[2,10] value[11,17]
      value: Ident[11,17] value="hidden"
    declarations[1]: Declaration[18,33] name="overflow-x" name[18,28] value[29,33]
      value: Ident[29,33] value="clip"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden;
  overflow-x: clip;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden;overflow-x:clip}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 89"]}}: code

```
a{overflow:hidden;overflow-x:clip}
```

## prints {"mode":"copy"}: code

```
a{overflow:hidden;overflow-x:clip}
```
