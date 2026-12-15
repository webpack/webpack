## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,74|18,73] right-parenthesis[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[1,76]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,75] name="background" name[2,12] value[13,75]
      value: Function[13,75] name="url" name[13,16]
        value: String[17,74] value="data:image/svg+xml,%3csvg%20fill=%27red%27%3e%3c/svg%3e" value[18,73]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("data:image/svg+xml,%3csvg%20fill=%27red%27%3e%3c/svg%3e");
}

```

## prints {"mode":"minify"}: code

```
a{background:url("data:image/svg+xml,<svg fill='red'></svg>")}
```

## prints {"mode":"copy"}: code

```
a{background:url("data:image/svg+xml,%3csvg%20fill=%27red%27%3e%3c/svg%3e")}
```
