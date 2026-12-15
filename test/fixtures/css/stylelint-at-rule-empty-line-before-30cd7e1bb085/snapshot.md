## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* whitespace[9,10] at-keyword[10,16|11,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[9,19]
  rules: AtRule[10,19] name="media" name[11,16] block[17,19]
    prelude: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
/* foo */
@media {
}

```

## prints {"mode":"copy"}: code

```
/* foo */
@media {}
```
