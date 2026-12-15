## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] whitespace[12,13] string[13,18|14,17] right-parenthesis[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="media" name[1,6] block[19,21]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,19] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Whitespace[12,13] value=" "
      value[3]: String[13,18] value="foo" value[14,17]
```

## prints {"mode":"beautify"}: code

```
@media (foo: 'foo') {
}

```

## prints {"mode":"copy"}: code

```
@media (foo: 'foo'){}
```
