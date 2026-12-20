## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: AtRule[0,8] name="media" name[1,6] block[7,8]
    prelude: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
@media {
}

```

## prints {"mode":"copy"}: code

```
@media {
```
