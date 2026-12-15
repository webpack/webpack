## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] whitespace[17,18] comment[18,31|20,29|18,20]/* whitespace[31,32] ident[32,37] semicolon[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,37] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="foo.css" value[9,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Whitespace[31,32] value=" "
    prelude[4]: Ident[32,37] value="print"
```

## prints {"mode":"beautify"}: code

```
@import "foo.css" /* comment */ print;

```

## prints {"mode":"minify"}: code

```
@import "foo.css" print;
```

## prints {"mode":"copy"}: code

```
@import 'foo.css' /* comment */ print;
```
