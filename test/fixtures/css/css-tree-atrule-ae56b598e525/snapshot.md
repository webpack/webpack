## tokenizes: tokens

```
at-keyword[0,5|1,5] comment[5,13|7,11|5,7]/* semicolon[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,13] name="test" name[1,5]
```

## prints {"mode":"beautify"}: code

```
@test /*test*/;

```

## prints {"mode":"copy"}: code

```
@test/*test*/;
```

## prints {"mode":"minify"}: code

```
@test;
```
