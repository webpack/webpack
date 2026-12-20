## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,7] ident[7,8] whitespace[8,10] ident[10,11] semicolon[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,11] name="test" name[1,5]
    prelude[0]: Whitespace[5,7] value="  "
    prelude[1]: Ident[7,8] value="x"
    prelude[2]: Whitespace[8,10] value="  "
    prelude[3]: Ident[10,11] value="y"
```

## prints {"mode":"beautify"}: code

```
@test x y;

```

## prints {"mode":"copy"}: code

```
@test  x  y;
```

## prints {"mode":"minify"}: code

```
@test x y;
```
