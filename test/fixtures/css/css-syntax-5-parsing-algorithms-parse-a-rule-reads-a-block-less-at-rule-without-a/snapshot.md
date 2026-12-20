## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] ident[8,9] semicolon[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,9] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Ident[8,9] value="x"
```

## parses {"entry":"parseARule"}: tree

```
AtRule[0,9] name="import" name[1,7]
  prelude[0]: Whitespace[7,8] value=" "
  prelude[1]: Ident[8,9] value="x"
```

## prints {"mode":"beautify"}: code

```
@import x;

```

## prints {"mode":"minify"}: code

```
@import x;
```

## prints {"mode":"copy"}: code

```
@import x;
```
