## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] at-keyword[7,11|8,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="media" name[1,6] block[12,14]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: AtKeyword[7,11] value="foo" name[8,11]
    prelude[2]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
@media @foo {
}

```

## prints {"mode":"copy"}: code

```
@media @foo {}
```
