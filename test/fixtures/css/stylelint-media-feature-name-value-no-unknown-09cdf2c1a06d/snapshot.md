## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,34] colon[34,35] whitespace[35,36] number[36,37]integer right-parenthesis[37,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[39,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,38] value="("
      value[0]: Ident[8,34] value="vertical-viewport-segments"
      value[1]: Colon[34,35] value=":"
      value[2]: Whitespace[35,36] value=" "
      value[3]: Number[36,37] value=3 integer value[36,37]
    prelude[2]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (vertical-viewport-segments: 3) {
}

```

## prints {"mode":"copy"}: code

```
@media (vertical-viewport-segments: 3) {}
```
