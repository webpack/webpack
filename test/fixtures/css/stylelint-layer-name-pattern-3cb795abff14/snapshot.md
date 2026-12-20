## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] delim[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="layer" name[1,6] block[15,17]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="foo"
    prelude[2]: Delim[10,11] value="."
    prelude[3]: Ident[11,14] value="Bar"
    prelude[4]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
@layer foo.Bar {
}

```

## prints {"mode":"minify"}: code

```
@layer foo.Bar{}
```

## prints {"mode":"copy"}: code

```
@layer foo.Bar {}
```
