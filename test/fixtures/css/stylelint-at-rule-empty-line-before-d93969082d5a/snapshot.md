## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* whitespace[9,11] at-keyword[11,17|12,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[9,19]
  rules: AtRule[11,19] name="media" name[12,17] block[17,19]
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

@media{}
```
