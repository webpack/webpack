## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,14|9,13] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="import" name[1,7] block[15,17]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,14] value="test" value[9,13]
    prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
@import "test" {
}

```

## prints {"mode":"minify"}: code

```
@import "test"{}
```

## prints {"mode":"copy"}: code

```
@import 'test' {}
```
