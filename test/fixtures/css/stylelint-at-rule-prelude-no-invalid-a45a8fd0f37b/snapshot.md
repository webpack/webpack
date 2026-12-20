## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="counter-style" name[1,14] block[19,21]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,18] value="foo"
    prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@counter-style foo {
}

```

## prints {"mode":"minify"}: code

```
@counter-style foo{}
```

## prints {"mode":"copy"}: code

```
@counter-style foo {}
```
