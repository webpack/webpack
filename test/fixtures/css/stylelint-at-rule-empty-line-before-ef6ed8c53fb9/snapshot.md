## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,8] comment[8,21|10,19|8,10]/* whitespace[21,23] at-keyword[23,29|24,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: AtRule[23,32] name="media" name[24,29] block[30,32]
    prelude: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}

/* comment */
@media {
}

```

## prints {"mode":"copy"}: code

```
"a {}\r\n\r\n/* comment */\r\n@media {}"
```
