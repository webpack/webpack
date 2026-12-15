## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] comma[14,15] whitespace[15,16] left-parenthesis[16,17] ident[17,26] colon[26,27] whitespace[27,28] dimension[28,33|28,30|30,33]integer right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] semicolon[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,37] name="media" name[1,6] block[35,37]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="--bar"
    prelude[2]: Comma[14,15] value=","
    prelude[3]: Whitespace[15,16] value=" "
    prelude[4]: SimpleBlock[16,34] value="("
      value[0]: Ident[17,26] value="min-width"
      value[1]: Colon[26,27] value=":"
      value[2]: Whitespace[27,28] value=" "
      value[3]: Dimension[28,33] name="rem" value=40 integer name[30,33] value[28,30]
    prelude[5]: Whitespace[34,35] value=" "
```

## parses: errors

```
error[38,38]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@media (--bar), (min-width: 40rem) {
}

```

## prints {"mode":"copy"}: code

```
@media (--bar), (min-width: 40rem) {};
```
