## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] ident[8,9] string[9,11|10,10] ident[11,12] semicolon[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,12] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Ident[8,9] value="a"
    prelude[2]: String[9,11] value[10,10]
    prelude[3]: Ident[11,12] value="R"
```

## prints {"mode":"beautify"}: code

```
@import a""R;

```

## prints {"mode":"minify"}: code

```
@import a""R;
```

## prints {"mode":"copy"}: code

```
@import a''R;
```
