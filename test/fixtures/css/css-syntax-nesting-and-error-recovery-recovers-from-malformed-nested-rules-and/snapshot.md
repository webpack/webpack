## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] delim[7,8] ident[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="media" name[1,6] block[6,10]
```

## parses: errors

```
warning[9,10]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
@media {
  .a;
}

```

## prints {"mode":"minify"}: code

```
@media{.a}
```

## prints {"mode":"copy"}: code

```
@media{.a}
```
