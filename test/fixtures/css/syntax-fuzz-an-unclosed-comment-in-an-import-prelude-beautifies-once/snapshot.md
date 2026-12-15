## tokenizes: tokens

```
at-keyword[0,7|1,7] left-square-bracket[7,8] error[11,11]:eof-in-comment comment[8,11|10,11|8,10]/* end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: AtRule[0,11] name="import" name[1,7]
    prelude: SimpleBlock[7,11] value="["
```

## parses: errors

```
error[11,11]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
@import[/*]*/];

```

## prints {"mode":"copy"}: code

```
@import[/*]
```

## prints {"mode":"minify"}: code

```
@import[];
```
