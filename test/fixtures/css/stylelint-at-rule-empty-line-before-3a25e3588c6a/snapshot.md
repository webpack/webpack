## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] comment[5,18|7,16|5,7]/* whitespace[18,20] at-keyword[20,26|21,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: AtRule[20,29] name="media" name[21,26] block[27,29]
    prelude: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
b {
} /* comment */

@media {
}

```

## prints {"mode":"copy"}: code

```
b {} /* comment */

@media {}
```
