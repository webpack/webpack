## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] comment[18,31|20,29|18,20]/* whitespace[31,33] at-keyword[33,39|34,39] whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: AtRule[33,42] name="media" name[34,39] block[40,42]
    prelude: Whitespace[39,40] value=" "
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
@keyframes foo {}
/* comment */

@media {}
```
