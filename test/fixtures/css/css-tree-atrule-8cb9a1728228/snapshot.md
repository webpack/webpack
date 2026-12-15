## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] delim[10,11] ident[11,14] semicolon[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,14] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="foo"
    prelude[2]: Delim[10,11] value="."
    prelude[3]: Ident[11,14] value="bar"
```

## prints {"mode":"beautify"}: code

```
@layer foo.bar;

```

## prints {"mode":"minify"}: code

```
@layer foo.bar;
```

## prints {"mode":"copy"}: code

```
@layer foo.bar;
```
