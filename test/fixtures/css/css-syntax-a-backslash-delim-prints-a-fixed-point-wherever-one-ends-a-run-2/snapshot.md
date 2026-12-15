## tokenizes: tokens

```
at-keyword[0,4|1,4] warning[4,5]:invalid-escape delim[4,5] whitespace[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: AtRule[0,6] name="foo" name[1,4]
    prelude[0]: Delim[4,5] value="�"
    prelude[1]: Whitespace[5,6] value="\n"
```

## parses: errors

```
warning[4,5]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
@foo \
;

```

## prints {"mode":"copy"}: code

```
@foo\

```

## prints {"mode":"minify"}: code

```
@foo \
;
```
