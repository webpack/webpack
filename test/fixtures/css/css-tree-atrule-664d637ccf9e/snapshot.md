## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,14|9,13] whitespace[14,15] comment[15,28|17,26|15,17]/* whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="import" name[1,7] block[29,31]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,14] value="test" value[9,13]
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@import "test" /* comment */ {
}

```

## prints {"mode":"minify"}: code

```
@import "test"{}
```

## prints {"mode":"copy"}: code

```
@import 'test' /* comment */ {}
```
