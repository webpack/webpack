## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] ident[5,8] whitespace[8,9] ident[9,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="foo" name[1,4] block[12,14]
    prelude[0]: Whitespace[4,5] value=" "
    prelude[1]: Ident[5,8] value="foo"
    prelude[2]: Whitespace[8,9] value=" "
    prelude[3]: Ident[9,12] value="bar"
```

## prints {"mode":"beautify"}: code

```
@foo foo bar {
}

```

## prints {"mode":"minify"}: code

```
@foo foo bar{}
```

## prints {"mode":"copy"}: code

```
@foo foo bar{}
```
