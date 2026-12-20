## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,47|18,46] right-parenthesis[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,48] name="background" name[2,12] value[13,48]
      value: Function[13,48] name="url" name[13,16]
        value: String[17,47] value="data:image/svg+xml,%3Csvg%3E" value[18,46]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("data:image/svg+xml,%3Csvg%3E");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(data:image/svg+xml,<svg>)}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
a{background:url('data:image/svg+xml,<svg>')}
```

## prints {"mode":"copy"}: code

```
a{background:url('data:image/svg+xml,%3Csvg%3E')}
```
