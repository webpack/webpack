## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] ident[5,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: AtRule[0,8] name="foo" name[1,4]
    prelude[0]: Whitespace[4,5] value="\n"
    prelude[1]: Ident[5,8] value="bar"
```

## prints {"mode":"beautify"}: code

```
@foo bar;

```

## prints {"mode":"copy"}: code

```
@foo
bar
```

## prints {"mode":"minify"}: code

```
@foo bar;
```
