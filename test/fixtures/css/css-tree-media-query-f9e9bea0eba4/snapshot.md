## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] whitespace[12,13] ident[13,16] whitespace[16,17] ident[17,20] right-parenthesis[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="media" name[1,6] block[21,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Whitespace[12,13] value=" "
      value[3]: Ident[13,16] value="bar"
      value[4]: Whitespace[16,17] value=" "
      value[5]: Ident[17,20] value="baz"
```

## prints {"mode":"beautify"}: code

```
@media (foo: bar baz) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo: bar baz){}
```
