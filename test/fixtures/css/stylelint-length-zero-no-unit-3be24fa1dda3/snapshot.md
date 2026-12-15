## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] number[19,20]integer right-parenthesis[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="media" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 0);

```

## prints {"mode":"minify"}: code

```
@media (width>=0);
```

## prints {"mode":"copy"}: code

```
@media (min-width: 0)
```
