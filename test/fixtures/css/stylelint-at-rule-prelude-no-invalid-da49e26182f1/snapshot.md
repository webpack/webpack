## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="property" name[1,9] block[15,17]
    prelude[0]: Whitespace[9,11] value="  "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
@property foo {
}

```

## prints {"mode":"minify"}: code

```
@property foo{}
```

## prints {"mode":"copy"}: code

```
@property  foo {}
```
