## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] warning[5,6]:invalid-escape delim[5,6] whitespace[6,7] semicolon[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: AtRule[0,7] name="foo" name[1,4]
    prelude[0]: Whitespace[4,5] value=" "
    prelude[1]: Delim[5,6] value="�"
    prelude[2]: Whitespace[6,7] value="\n"
```

## parses: errors

```
warning[5,6]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
@foo \
;

```

## prints {"mode":"minify"}: code

```
@foo \
;
```

## prints {"mode":"copy"}: code

```
@foo \
;
```
