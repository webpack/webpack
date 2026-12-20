## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="position-try" name[1,13] block[20,22]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,19] value="--foo"
    prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
@position-try --foo {
}

```

## prints {"mode":"minify"}: code

```
@position-try --foo{}
```

## prints {"mode":"copy"}: code

```
@position-try --foo {}
```
