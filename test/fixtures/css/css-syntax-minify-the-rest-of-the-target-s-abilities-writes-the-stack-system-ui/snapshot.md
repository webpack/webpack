## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,23] comma[23,24] ident[24,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="font-family" name[2,13] value[14,34]
      value[0]: Ident[14,23] value="system-ui"
      value[1]: Comma[23,24] value=","
      value[2]: Ident[24,34] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: system-ui, sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:system-ui,sans-serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Noto Sans,Ubuntu,Cantarell,Helvetica Neue,sans-serif}
```

## prints {"mode":"copy"}: code

```
a{font-family:system-ui,sans-serif}
```
