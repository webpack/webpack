## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,13] colon[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="supports" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,14] value="("
      value[0]: Ident[12,13] value="a"
      value[1]: Colon[13,14] value=":"
```

## prints {"mode":"beautify"}: code

```
@suppo\rts (a:);

```

## prints {"mode":"minify"}: code

```
@supports(a:);
```

## prints {"environment":{"browsers":["firefox 40"]},"transforms":{"foldCase":false},"mode":"minify"}: code

```
@supports(a:);
```

## prints {"mode":"copy"}: code

```
@suppo\rts (a:
```
