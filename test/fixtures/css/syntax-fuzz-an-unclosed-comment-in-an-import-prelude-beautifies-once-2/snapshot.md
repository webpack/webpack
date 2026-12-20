## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,10|8,9] error[13,13]:eof-in-comment comment[10,13|12,13|10,12]/* end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,13] name="a" name[8,9]
```

## parses: errors

```
error[13,13]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
@import a(/*)*/);

```

## prints {"mode":"copy"}: code

```
@import a(/*)
```

## prints {"mode":"minify"}: code

```
@import a();
```
