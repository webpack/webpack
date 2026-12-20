## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] string[7,12|8,11] semicolon[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,12] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: String[7,12] value="foo" value[8,11]
```

## prints {"mode":"beautify"}: code

```
@layer "foo";

```

## prints {"mode":"minify"}: code

```
@layer "foo";
```

## prints {"mode":"copy"}: code

```
@layer "foo";
```
