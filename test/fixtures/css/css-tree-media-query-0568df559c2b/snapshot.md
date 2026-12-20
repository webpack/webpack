## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] number[12,13]integer delim[13,14] number[14,15]integer right-parenthesis[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="media" name[1,6] block[16,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,16] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Number[12,13] value=0 integer value[12,13]
      value[3]: Delim[13,14] value="/"
      value[4]: Number[14,15] value=1 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
@media (foo:0/1) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo:0/1){}
```
