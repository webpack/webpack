## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] whitespace[12,13] number[13,14]integer delim[14,15] right-parenthesis[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="media" name[1,6] block[16,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,16] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Whitespace[12,13] value=" "
      value[3]: Number[13,14] value=1 integer value[13,14]
      value[4]: Delim[14,15] value="/"
```

## prints {"mode":"beautify"}: code

```
@media (foo: 1/) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo: 1/){}
```
