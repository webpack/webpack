## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] string[6,12|7,11] semicolon[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,12] name="test" name[1,5]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: String[6,12] value="blah" value[7,11]
```

## prints {"mode":"beautify"}: code

```
@test "blah";

```

## prints {"mode":"minify"}: code

```
@test "blah";
```

## prints {"mode":"copy"}: code

```
@test "blah";
```
