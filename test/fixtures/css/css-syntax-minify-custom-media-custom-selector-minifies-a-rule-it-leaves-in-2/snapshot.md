## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] delim[25,26] dimension[26,30|26,28|28,30]integer right-parenthesis[30,31] semicolon[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,31] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,31] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value="<"
      value[2]: Delim[25,26] value="="
      value[3]: Dimension[26,30] name="em" value=30 integer name[28,30] value[26,28]
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (width<=30em);

```

## prints {"mode":"minify","environment":{"browsers":["chrome 90"]}}: code

```
@custom-media --m (max-width:30em);
```

## prints {"mode":"minify"}: code

```
@custom-media --m (width<=30em);
```

## prints {"mode":"copy"}: code

```
@custom-media --m (width<=30em);
```
