## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] ident[15,21] semicolon[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,21] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
    prelude[2]: Ident[15,21] value="SCREEN"
```

## prints {"mode":"beautify"}: code

```
@import "a.css" screen;

```

## prints {"mode":"minify"}: code

```
@import "a.css"screen;
```

## prints {"mode":"copy"}: code

```
@import "a.css"SCREEN;
```
