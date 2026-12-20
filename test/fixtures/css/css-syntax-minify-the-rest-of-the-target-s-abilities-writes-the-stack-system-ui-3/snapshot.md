## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer whitespace[11,12] ident[12,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="font" name[2,6] value[7,21]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,21] value="system-ui"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 12px system-ui;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px system-ui}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{font:12px system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Noto Sans,Ubuntu,Cantarell,Helvetica Neue}
```

## prints {"mode":"copy"}: code

```
a{font:12px system-ui}
```
