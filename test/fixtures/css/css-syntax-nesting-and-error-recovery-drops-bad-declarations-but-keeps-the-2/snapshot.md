## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] delim[9,10] delim[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="media" name[1,6] block[6,13]
```

## parses: errors

```
warning[12,13]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
@media {
  !!!;
}

```

## prints {"mode":"minify"}: code

```
@media{!!!}
```

## prints {"mode":"copy"}: code

```
@media{ !!! }
```
