## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,19] whitespace[19,20] left-parenthesis[20,21] ident[21,30] colon[30,31] whitespace[31,32] number[32,33]integer right-parenthesis[33,34] semicolon[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,34] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,19] value="--foa"
    prelude[2]: Whitespace[19,20] value=" "
    prelude[3]: SimpleBlock[20,34] value="("
      value[0]: Ident[21,30] value="min-width"
      value[1]: Colon[30,31] value=":"
      value[2]: Whitespace[31,32] value=" "
      value[3]: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
@custom-media --foa (min-width: 0);

```

## prints {"mode":"minify"}: code

```
@custom-media --foa (width>=0);
```

## prints {"mode":"copy"}: code

```
@custom-media --foa (min-width: 0);
```
