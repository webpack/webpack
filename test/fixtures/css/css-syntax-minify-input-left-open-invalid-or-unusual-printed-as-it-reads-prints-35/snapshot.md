## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,19] colon[19,20] ident[20,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="SUPPORTS" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,23] value="("
      value: SimpleBlock[11,23] value="("
        value[0]: Ident[12,19] value="DISPLAY"
        value[1]: Colon[19,20] value=":"
        value[2]: Ident[20,23] value="GRI"
```

## prints {"mode":"beautify"}: code

```
@supports ((display: gri));

```

## prints {"mode":"minify"}: code

```
@supports(DISPLAY:GRI);
```

## prints {"mode":"copy"}: code

```
@SUPPORTS ((DISPLAY:GRI
```
