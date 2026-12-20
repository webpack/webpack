## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="font-palette-values" name[1,20] block[25,27]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,24] value="foo"
    prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@font-palette-values foo {
}

```

## prints {"mode":"minify"}: code

```
@font-palette-values foo{}
```

## prints {"mode":"copy"}: code

```
@font-palette-values foo {}
```
