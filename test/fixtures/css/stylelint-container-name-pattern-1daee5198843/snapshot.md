## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="container" name[1,10] block[16,18]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="NONE"
    prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
@container NONE {
}

```

## prints {"mode":"copy"}: code

```
@container NONE {}
```
