## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] number[12,14]integer delim[14,15] number[15,16]integer right-parenthesis[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="media" name[1,6] block[17,19]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,17] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Number[12,14] value=-1 integer value[12,14]
      value[3]: Delim[14,15] value="/"
      value[4]: Number[15,16] value=5 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
@media (foo:-1/5) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo:-1/5){}
```
