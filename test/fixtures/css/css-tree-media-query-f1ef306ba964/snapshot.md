## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] number[12,13]integer delim[13,14] number[14,17]number right-parenthesis[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="media" name[1,6] block[18,20]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,18] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Number[12,13] value=1 integer value[12,13]
      value[3]: Delim[13,14] value="/"
      value[4]: Number[14,17] value=100 value[14,17]
```

## prints {"mode":"beautify"}: code

```
@media (foo:1/1e2) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo:1/1e2){}
```
