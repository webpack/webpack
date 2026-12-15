## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,19] comment[19,32|21,30|19,21]/* whitespace[32,36] at-keyword[36,42|37,42] whitespace[42,43] left-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: AtRule[36,45] name="media" name[37,42] block[43,45]
    prelude: Whitespace[42,43] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
/* comment */

@media {
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
"@keyframes foo {}\r\n/* comment */\r\n\r\n@media {}"
```
