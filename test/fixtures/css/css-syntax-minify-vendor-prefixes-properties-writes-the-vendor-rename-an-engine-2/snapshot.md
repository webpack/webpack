## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="block-size" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  block-size: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{block-size:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{-webkit-logical-height:1px;block-size:1px}
```

## prints {"mode":"copy"}: code

```
a{block-size:1px}
```
