## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] semicolon[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,13] name="media" name[1,6] block[11,13]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    prelude[2]: Whitespace[10,11] value=" "
```

## parses: errors

```
error[14,14]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@media all {
}

```

## prints {"mode":"copy"}: code

```
@media all {};
```
