## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,17] semicolon[17,18] ident[18,28] colon[28,29] ident[29,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="overflow" name[2,10] value[11,17]
      value: Ident[11,17] value="hidden"
    declarations[1]: Declaration[18,37] name="overflow-x" name[18,28] value[29,37]
      value: Ident[29,37] value="sideways"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden;
  overflow-x: sideways;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden;overflow-x:sideways}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{overflow:hidden;overflow-x:sideways}
```

## prints {"mode":"copy"}: code

```
a{overflow:hidden;overflow-x:sideways}
```
