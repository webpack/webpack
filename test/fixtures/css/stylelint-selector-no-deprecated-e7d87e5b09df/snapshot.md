## tokenizes: tokens

```
ident[0,4] comma[4,5] whitespace[5,6] ident[6,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Ident[0,4] value="abbr"
    prelude[1]: Comma[4,5] value=","
    prelude[2]: Whitespace[5,6] value=" "
    prelude[3]: Ident[6,11] value="popup"
    prelude[4]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
abbr,
popup {
}

```

## prints {"mode":"copy"}: code

```
abbr, popup {}
```
