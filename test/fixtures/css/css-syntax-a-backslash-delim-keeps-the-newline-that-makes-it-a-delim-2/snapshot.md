## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] ident[5,8] warning[8,9]:invalid-escape delim[8,9] whitespace[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="foo" name[1,4]
    prelude[0]: Whitespace[4,5] value=" "
    prelude[1]: Ident[5,8] value="bar"
    prelude[2]: Delim[8,9] value="�"
    prelude[3]: Whitespace[9,10] value="\n"
```

## parses: errors

```
warning[8,9]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
@foo bar \
;

```

## prints {"mode":"copy"}: code

```
@foo bar\

```

## prints {"mode":"minify"}: code

```
@foo bar \
;
```
