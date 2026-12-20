## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] warning[12,13]:unexpected-character-in-url bad-url[7,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="media" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: BadUrl[7,13] value="url(x\""
```

## parses: errors

```
warning[12,13]:unexpected-character-in-url
```

## prints {"mode":"beautify"}: code

```
@media url(x");

```

## prints {"mode":"copy"}: code

```
@media url(x"
```

## prints {"mode":"minify"}: code

```
@media url(x");
```
