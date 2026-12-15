## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,14|9,13] whitespace[14,15] ident[15,18] semicolon[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,18] name="ImpOrt" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,14] value="test" value[9,13]
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,18] value="all"
```

## prints {"mode":"beautify"}: code

```
@import "test" all;

```

## prints {"mode":"minify"}: code

```
@import "test" all;
```

## prints {"mode":"copy"}: code

```
@ImpOrt 'test' all;
```
