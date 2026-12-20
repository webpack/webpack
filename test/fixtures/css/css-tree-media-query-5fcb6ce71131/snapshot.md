## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] number[8,9]integer delim[9,10] ident[10,13] right-parenthesis[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="media" name[1,6] block[14,16]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Number[8,9] value=1 integer value[8,9]
      value[1]: Delim[9,10] value="<"
      value[2]: Ident[10,13] value="foo"
```

## prints {"mode":"beautify"}: code

```
@media (1<foo) {
}

```

## prints {"mode":"copy"}: code

```
@media (1<foo){}
```
