## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] at-keyword[7,12|8,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="media" name[1,6] block[6,13]
    rules: AtRule[7,12] name="page" name[8,12]
```

## prints {"mode":"beautify"}: code

```
@media {
  @page;
}

```

## prints {"mode":"minify"}: code

```
@media{@page}
```

## prints {"mode":"copy"}: code

```
@media{@page}
```
