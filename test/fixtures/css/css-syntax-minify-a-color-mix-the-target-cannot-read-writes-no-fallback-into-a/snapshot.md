## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,11|8,9|9,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="inset" name[2,7] value[8,11]
      value: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{inset:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]},"transforms":{"colorFallbacks":false}}: code

```
a{top:1px;right:1px;bottom:1px;left:1px}
```

## prints {"mode":"copy"}: code

```
a{inset:1px}
```
