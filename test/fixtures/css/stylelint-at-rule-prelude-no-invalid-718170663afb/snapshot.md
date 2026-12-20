## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] semicolon[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: AtRule[0,10] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="foo"
```

## prints {"mode":"beautify"}: code

```
@layer foo;

```

## prints {"mode":"minify"}: code

```
@layer foo;
```

## prints {"mode":"copy"}: code

```
@layer foo;
```
