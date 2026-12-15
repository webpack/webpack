## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] comma[14,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] semicolon[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,26] name="media" name[1,6] block[24,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="--bar"
    prelude[2]: Comma[14,15] value=","
    prelude[3]: Whitespace[15,16] value=" "
    prelude[4]: SimpleBlock[16,23] value="("
      value: Ident[17,22] value="--baz"
    prelude[5]: Whitespace[23,24] value=" "
```

## parses: errors

```
error[27,27]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@media (--bar), (--baz) {
}

```

## prints {"mode":"copy"}: code

```
@media (--bar), (--baz) {};
```
