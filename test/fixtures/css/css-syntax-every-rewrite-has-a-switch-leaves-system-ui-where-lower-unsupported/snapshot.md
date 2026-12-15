## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="font-family" name[2,13] value[14,23]
      value: Ident[14,23] value="system-ui"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: system-ui;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:system-ui}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Noto Sans,Ubuntu,Cantarell,Helvetica Neue}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 55"]}}: code

```
a{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Noto Sans,Ubuntu,Cantarell,Helvetica Neue}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{font-family:system-ui}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]},"transforms":{"lowerUnsupported":false}}: code

```
a{font-family:system-ui}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 56"]}}: code

```
a{font-family:system-ui}
```

## prints {"mode":"copy"}: code

```
a{font-family:system-ui}
```
