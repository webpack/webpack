## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] error[8,9]:eof-in-escape ident[7,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: AtRule[0,9] name="media" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,9] value="a�"
```

## parses: errors

```
error[8,9]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
@media a�;

```

## prints {"mode":"copy"}: code

```
@media a\
```

## prints {"mode":"minify"}: code

```
@media a�;
```
