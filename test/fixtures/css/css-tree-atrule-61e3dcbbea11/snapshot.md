## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,14|9,13] whitespace[14,15] string[15,20|16,19] whitespace[20,21] semicolon[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,21] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,14] value="test" value[9,13]
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: String[15,20] value="asd" value[16,19]
    prelude[4]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@import "test" "asd";

```

## prints {"mode":"minify"}: code

```
@import "test" "asd";
```

## prints {"mode":"copy"}: code

```
@import 'test' 'asd' ;
```
