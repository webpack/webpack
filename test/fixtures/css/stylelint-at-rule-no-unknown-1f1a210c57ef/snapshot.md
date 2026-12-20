## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] ident[17,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="scroll-timeline" name[1,16] block[21,23]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Ident[17,20] value="foo"
    prelude[2]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@scroll-timeline foo {
}

```

## prints {"mode":"minify"}: code

```
@scroll-timeline foo{}
```

## prints {"mode":"copy"}: code

```
@scroll-timeline foo {}
```
