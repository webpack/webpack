## tokenizes: tokens

```
at-keyword[0,5|1,5] comment[5,13|7,11|5,7]/* ident[13,14] comment[14,22|16,20|14,16]/* whitespace[22,23] ident[23,24] semicolon[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,24] name="test" name[1,5]
    prelude[0]: Ident[13,14] value="x"
    prelude[1]: Whitespace[22,23] value=" "
    prelude[2]: Ident[23,24] value="y"
```

## prints {"mode":"beautify"}: code

```
@test /*test*/x/*test*/ y;

```

## prints {"mode":"copy"}: code

```
@test/*test*/x/*test*/ y;
```

## prints {"mode":"minify"}: code

```
@test x y;
```
