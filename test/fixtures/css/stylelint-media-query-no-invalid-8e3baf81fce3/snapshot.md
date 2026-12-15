## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="media" name[1,6] block[19,21]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,18] value="unknown"
    prelude[4]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@media not unknown {
}

```

## prints {"mode":"copy"}: code

```
@media not unknown {}
```
