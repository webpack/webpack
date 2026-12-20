## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] colon[11,12] number[12,15]number delim[15,16] number[16,19]number right-parenthesis[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="media" name[1,6] block[20,22]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,11] value="foo"
      value[1]: Colon[11,12] value=":"
      value[2]: Number[12,15] value=2.5 value[12,15]
      value[3]: Delim[15,16] value="/"
      value[4]: Number[16,19] value=1.6 value[16,19]
```

## prints {"mode":"beautify"}: code

```
@media (foo:2.5/1.6) {
}

```

## prints {"mode":"copy"}: code

```
@media (foo:2.5/1.6){}
```
