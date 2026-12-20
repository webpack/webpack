## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,63|18,62] right-parenthesis[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[1,65]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,64] name="background" name[2,12] value[13,64]
      value: Function[13,64] name="url" name[13,16]
        value: String[17,63] value="data:image/svg+xml,%3Csvg%3E%C3%A9%3C/svg%3E" value[18,62]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("data:image/svg+xml,%3Csvg%3E%C3%A9%3C/svg%3E");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(data:image/svg+xml,<svg>%C3%A9</svg>)}
```

## prints {"mode":"copy"}: code

```
a{background:url("data:image/svg+xml,%3Csvg%3E%C3%A9%3C/svg%3E")}
```
