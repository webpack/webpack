## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* whitespace[9,11] at-keyword[11,17|12,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[9,20]
  rules: AtRule[11,20] name="media" name[12,17] block[18,20]
    prelude: Whitespace[17,18] value=" "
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
