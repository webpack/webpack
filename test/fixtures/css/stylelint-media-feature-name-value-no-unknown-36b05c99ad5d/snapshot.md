## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] comment[15,30|17,28|15,17]/* number[30,32]integer right-parenthesis[32,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[34,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,33] value="("
      value[0]: Ident[8,13] value="hover"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Number[30,32] value=15 integer value[30,32]
    prelude[2]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (hover: /* a comment */15) {
}

```

## prints {"mode":"copy"}: code

```
@media (hover: /* a comment */15) {}
```
