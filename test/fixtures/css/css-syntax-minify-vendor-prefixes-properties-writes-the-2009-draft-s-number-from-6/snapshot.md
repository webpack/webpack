## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="flex" name[2,6] value[7,11]
      value: Dimension[7,11] name="px" value=10 integer name[9,11] value[7,9]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{flex:10px}
```

## prints {"mode":"minify","environment":{"browsers":["android 4.3"]}}: code

```
a{flex:10px}
```

## prints {"mode":"copy"}: code

```
a{flex:10px}
```
