## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,19] semicolon[19,20] ident[20,30] colon[30,31] ident[31,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="overflow-x" name[2,12] value[13,19]
      value: Ident[13,19] value="hidden"
    declarations[1]: Declaration[20,37] name="overflow-y" name[20,30] value[31,37]
      value: Ident[31,37] value="hidden"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow-x: hidden;
  overflow-y: hidden;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{overflow:hidden}
```

## prints {"mode":"copy"}: code

```
a{overflow-x:hidden;overflow-y:hidden}
```
