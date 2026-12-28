## tokenizes: tokens

```
at-keyword[0,6|1,6] right-square-bracket[6,7] error[11,12]:eof-in-escape error[12,12]:eof-in-url url[7,12|11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="media" name[1,6]
    prelude[0]: RightSquareBracket[6,7] value="]"
    prelude[1]: Url[7,12] value="�" value[11,12]
```

## parses: errors

```
error[11,12]:eof-in-escape error[12,12]:eof-in-url
```

## prints {"mode":"beautify"}: code

```
@media ]url(�);

```

## prints {"mode":"minify"}: code

```
@media]url(�);
```

## prints {"mode":"copy"}: code

```
@media]url(\
```
