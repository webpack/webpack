## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="block-size" name[2,12] value[13,24]
      value: Ident[13,24] value="max-content"
```

## prints {"mode":"beautify"}: code

```
a {
  block-size: max-content;
}

```

## prints {"mode":"minify"}: code

```
a{block-size:max-content}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 50"]}}: code

```
a{block-size:-moz-max-content;block-size:max-content}
```

## prints {"mode":"copy"}: code

```
a{block-size:max-content}
```
