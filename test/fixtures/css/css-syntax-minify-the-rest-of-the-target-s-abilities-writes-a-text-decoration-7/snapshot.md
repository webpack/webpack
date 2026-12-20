## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="text-decoration" name[2,17] value[18,27]
      value: Ident[18,27] value="underline"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline}
```
