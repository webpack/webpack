## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] ident[5,8] whitespace[8,9] warning[9,10]:invalid-escape delim[9,10] whitespace[10,11] semicolon[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,11] name="foo" name[1,4]
    prelude[0]: Whitespace[4,5] value=" "
    prelude[1]: Ident[5,8] value="bar"
    prelude[2]: Whitespace[8,9] value=" "
    prelude[3]: Delim[9,10] value="�"
    prelude[4]: Whitespace[10,11] value="\n"
```

## parses: errors

```
warning[9,10]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
@foo bar \
;

```

## prints {"mode":"minify"}: code

```
@foo bar \
;
```

## prints {"mode":"copy"}: code

```
@foo bar \
;
```
