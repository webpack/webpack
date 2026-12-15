## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="transform" name[2,11] value[12,16]
      value: Ident[12,16] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  transform: none;
}

```

## prints {"mode":"minify"}: code

```
a{transform:none}
```

## prints {"mode":"minify","environment":{"browsers":["opera 12.1"]}}: code

```
a{-o-transform:none;transform:none}
```

## prints {"mode":"minify","environment":{"browsers":["opera 20"]}}: code

```
a{-webkit-transform:none;transform:none}
```

## prints {"mode":"copy"}: code

```
a{transform:none}
```
