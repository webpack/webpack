## tokenizes: tokens

```
ident[0,4] left-curly-bracket[4,5] ident[5,17] colon[17,18] ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[4,23]
    prelude: Ident[0,4] value="html"
    declarations: Declaration[5,22] name="color-scheme" name[5,17] value[18,22]
      value: Ident[18,22] value="dark"
```

## prints {"mode":"beautify"}: code

```
html {
  color-scheme: dark;
}

```

## prints {"mode":"minify"}: code

```
html{color-scheme:dark}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
html{color-scheme:dark}
```

## prints {"mode":"copy"}: code

```
html{color-scheme:dark}
```
