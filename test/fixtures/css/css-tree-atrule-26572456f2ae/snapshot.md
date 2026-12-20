## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] semicolon[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,11] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="test"
```

## prints {"mode":"beautify"}: code

```
@layer test;

```

## prints {"mode":"minify"}: code

```
@layer test;
```

## prints {"mode":"copy"}: code

```
@layer test;
```
