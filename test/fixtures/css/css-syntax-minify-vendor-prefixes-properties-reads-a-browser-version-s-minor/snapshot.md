## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="appearance" name[2,12] value[13,17]
      value: Ident[13,17] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  appearance: none;
}

```

## prints {"mode":"minify"}: code

```
a{appearance:none}
```

## prints {"mode":"minify","environment":{"browsers":["ios_saf 15.2-15.3"]}}: code

```
a{-webkit-appearance:none;appearance:none}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15.3"]}}: code

```
a{-webkit-appearance:none;appearance:none}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15.4"]}}: code

```
a{appearance:none}
```

## prints {"mode":"copy"}: code

```
a{appearance:none}
```
