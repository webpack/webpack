## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,73|17,72] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[1,74]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,73] name="background" name[2,12] value[13,73]
      value: Url[13,73] value="data:image/svg+xml,%3csvg%20fill=%27red%27%3e%3c/svg%3e" value[17,72]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(data:image/svg+xml,%3csvg%20fill=%27red%27%3e%3c/svg%3e);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(data:image/svg+xml,<svg%20fill=%27red%27></svg>)}
```

## prints {"mode":"copy"}: code

```
a{background:url(data:image/svg+xml,%3csvg%20fill=%27red%27%3e%3c/svg%3e)}
```
