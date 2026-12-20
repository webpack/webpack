## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] semicolon[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,13] name="property" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="foo"
```

## prints {"mode":"beautify"}: code

```
@property foo;

```

## prints {"mode":"minify"}: code

```
@property foo;
```

## prints {"mode":"copy"}: code

```
@property foo;
```
