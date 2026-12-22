## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,11|9,10] semicolon[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,11] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,11] value="x" value[9,10]
```

## prints {"mode":"beautify"}: code

```
@import "x";

```

## prints {"mode":"minify"}: code

```
@import "x";
```

## prints {"mode":"copy"}: code

```
@import 'x';
```

## prints {"mode":"minify","visit":{"types":["AtRule"],"exit":false,"at":[{"type":"AtRule","do":"insert","args":[{"Field":"declarations"},"a:b"]}]}}: code

```
@import "x";
```

## prints {"mode":"minify","visit":{"types":["AtRule"],"exit":false,"at":[{"type":"AtRule","do":"insert","args":[{"Field":"declarations"},"a:b"]}]}}: visits

```
AtRule[0,11] !insert: css syntax: an AtRule with no block holds no declarations
```
