## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] string[10,17|11,16] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name=" charset" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: String[10,17] value="utf-8" value[11,16]
```

## prints {"mode":"beautify"}: code

```
@ charset "utf-8";

```

## prints {"mode":"copy"}: code

```
@ charset "utf-8"
```

## prints {"mode":"minify"}: code

```
@ charset "utf-8";
```
