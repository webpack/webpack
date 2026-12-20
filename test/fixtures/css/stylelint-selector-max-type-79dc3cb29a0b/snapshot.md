## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,7] value="bar"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,11] value="baz"
    prelude[5]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
foo bar baz {
}

```

## prints {"mode":"copy"}: code

```
foo bar baz {}
```
