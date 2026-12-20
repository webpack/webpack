## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="background-size" name[2,17] value[18,23]
      value: Ident[18,23] value="cover"
```

## prints {"mode":"beautify"}: code

```
a {
  background-size: cover;
}

```

## prints {"mode":"minify"}: code

```
a{background-size:cover}
```

## prints {"mode":"minify","environment":{"browsers":["opera 10.0-10.1"]}}: code

```
a{-o-background-size:cover;background-size:cover}
```

## prints {"mode":"minify","environment":{"browsers":["opera 10.5"]}}: code

```
a{background-size:cover}
```

## prints {"mode":"copy"}: code

```
a{background-size:cover}
```
