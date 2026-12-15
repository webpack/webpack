## tokenizes: tokens

```
at-keyword[0,2|1,2] whitespace[2,3] ident[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] ident[9,10] semicolon[10,11] whitespace[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,10] name="v" name[1,2]
    prelude[0]: Whitespace[2,3] value=" "
    prelude[1]: Ident[3,4] value="w"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Ident[5,6] value="x"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Ident[7,8] value="y"
    prelude[6]: Whitespace[8,9] value=" "
    prelude[7]: Ident[9,10] value="z"
```

## prints {"mode":"beautify"}: code

```
@v w x y z;

```

## prints {"mode":"minify"}: code

```
@v w x y z;
```
