## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,14] whitespace[14,15] comment[15,28|17,26|15,17]/* right-parenthesis[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="media" name[1,6] block[30,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,29] value="("
      value[0]: Ident[8,14] value="update"
      value[1]: Whitespace[14,15] value=" "
    prelude[2]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (update /* pw:need */) {
}

```

## prints {"mode":"copy"}: code

```
@media (update /* pw:need */) {}
```
