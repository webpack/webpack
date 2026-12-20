## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] whitespace[6,7] comment[7,16|9,14|7,9]/* whitespace[16,17] at-keyword[17,23|18,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,6] block[4,6]
    prelude[0]: Ident[0,3] value="bar"
    prelude[1]: Whitespace[3,4] value=" "
  rules[1]: AtRule[17,26] name="media" name[18,23] block[24,26]
    prelude: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
bar {
} /* foo */
@media {
}

```

## prints {"mode":"copy"}: code

```
bar {} /* foo */
@media {}
```
