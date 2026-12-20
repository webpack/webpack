## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] semicolon[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,17] name="media" name[1,6] block[15,17]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="--bar"
    prelude[2]: Whitespace[14,15] value=" "
```

## parses: errors

```
error[18,18]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@media (--bar) {
}

```

## prints {"mode":"copy"}: code

```
@media (--bar) {};
```
