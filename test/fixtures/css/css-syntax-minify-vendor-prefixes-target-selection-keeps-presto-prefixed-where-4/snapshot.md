## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="object-fit" name[2,12] value[13,18]
      value: Ident[13,18] value="cover"
```

## prints {"mode":"beautify"}: code

```
a {
  object-fit: cover;
}

```

## prints {"mode":"minify"}: code

```
a{object-fit:cover}
```

## prints {"mode":"minify","environment":{"browsers":["opera 10.6"]}}: code

```
a{-o-object-fit:cover;object-fit:cover}
```

## prints {"mode":"minify","environment":{"browsers":["opera 10.5"]}}: code

```
a{object-fit:cover}
```

## prints {"mode":"copy"}: code

```
a{object-fit:cover}
```
