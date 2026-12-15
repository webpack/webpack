## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="media" name[1,6] block[20,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,19] value="("
      value: Ident[8,18] value="monochrome"
    prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (monochrome) {
}

```

## prints {"mode":"copy"}: code

```
@media (monochrome) { }
```
