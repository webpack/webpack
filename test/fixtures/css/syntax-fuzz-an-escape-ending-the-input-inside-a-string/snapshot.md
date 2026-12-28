## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] error[11,11]:eof-in-string string[7,11|8,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: AtRule[0,11] name="media" name[1,6]
    prelude: SimpleBlock[6,11] value="("
      value: String[7,11] value="/*" value[8,11]
```

## parses: errors

```
error[11,11]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
@media ('/*');

```

## prints {"mode":"minify"}: code

```
@media ("/*");
```

## prints {"mode":"copy"}: code

```
@media('/*\
```
