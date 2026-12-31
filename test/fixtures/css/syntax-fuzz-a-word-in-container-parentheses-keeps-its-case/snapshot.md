## tokenizes: tokens

```
at-keyword[0,10|1,10] left-parenthesis[10,11] ident[11,12] whitespace[12,13] ident[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="container" name[1,10]
    prelude: SimpleBlock[10,14] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,14] value="B"
```

## prints {"mode":"beautify"}: code

```
@container (a B);

```

## prints {"mode":"minify"}: code

```
@container(a b);
```

## prints {"mode":"copy"}: code

```
@container(a B
```
