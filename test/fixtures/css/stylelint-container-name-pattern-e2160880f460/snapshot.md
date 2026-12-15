## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="container" name[1,10] block[19,21]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="foo-bar"
    prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar {
}

```

## prints {"mode":"copy"}: code

```
@container foo-bar {}
```
