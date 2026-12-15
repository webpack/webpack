## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] string[21,30|22,29] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="font-feature-values" name[1,20]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: String[21,30] value="foo bar" value[22,29]
```

## prints {"mode":"beautify"}: code

```
@font-feature-values "foo bar";

```

## prints {"mode":"copy"}: code

```
@font-feature-values "foo bar"
```

## prints {"mode":"minify"}: code

```
@font-feature-values "foo bar";
```
