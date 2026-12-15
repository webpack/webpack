## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] string[11,17|12,16] semicolon[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,17] name="directive" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: String[11,17] value=":foo" value[12,16]
```

## prints {"mode":"beautify"}: code

```
@directive ":foo";

```

## prints {"mode":"minify"}: code

```
@directive ":foo";
```

## prints {"mode":"copy"}: code

```
@directive ":foo";
```
