## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] number[8,9]integer delim[9,10] number[10,11]integer delim[11,12] ident[12,15] right-parenthesis[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="media" name[1,6] block[16,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,16] value="("
      value[0]: Number[8,9] value=1 integer value[8,9]
      value[1]: Delim[9,10] value="/"
      value[2]: Number[10,11] value=2 integer value[10,11]
      value[3]: Delim[11,12] value="<"
      value[4]: Ident[12,15] value="foo"
```

## prints {"mode":"beautify"}: code

```
@media (1/2<foo) {
}

```

## prints {"mode":"copy"}: code

```
@media (1/2<foo){}
```
