## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] delim[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="scope" name[1,6] block[12,14]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Delim[7,8] value="."
    prelude[2]: Ident[8,11] value="foo"
    prelude[3]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
@scope .foo {
}

```

## prints {"mode":"minify"}: code

```
@scope .foo{}
```

## prints {"mode":"copy"}: code

```
@scope .foo {}
```
