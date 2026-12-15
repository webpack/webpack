## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="text-overflow" name[2,15] value[16,24]
      value: Ident[16,24] value="ellipsis"
```

## prints {"mode":"beautify"}: code

```
a {
  text-overflow: ellipsis;
}

```

## prints {"mode":"minify"}: code

```
a{text-overflow:ellipsis}
```

## prints {"mode":"minify","environment":{"browsers":["op_mob 12"]}}: code

```
a{-o-text-overflow:ellipsis;text-overflow:ellipsis}
```

## prints {"mode":"minify","environment":{"browsers":["op_mob 12.1"]}}: code

```
a{text-overflow:ellipsis}
```

## prints {"mode":"minify","environment":{"browsers":["opera 11"]}}: code

```
a{text-overflow:ellipsis}
```

## prints {"mode":"copy"}: code

```
a{text-overflow:ellipsis}
```
