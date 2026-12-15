## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,36] colon[36,37] whitespace[37,38] ident[38,51] right-parenthesis[51,52] whitespace[52,53] left-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="media" name[1,6] block[53,55]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,52] value="("
      value[0]: Ident[8,36] value="prefers-reduced-transparency"
      value[1]: Colon[36,37] value=":"
      value[2]: Whitespace[37,38] value=" "
      value[3]: Ident[38,51] value="no-preference"
    prelude[2]: Whitespace[52,53] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (prefers-reduced-transparency: no-preference) {
}

```

## prints {"mode":"copy"}: code

```
@media (prefers-reduced-transparency: no-preference) {}
```
