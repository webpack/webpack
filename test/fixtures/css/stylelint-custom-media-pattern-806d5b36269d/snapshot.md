## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,26] whitespace[26,27] left-parenthesis[27,28] ident[28,37] colon[37,38] whitespace[38,39] number[39,40]integer right-parenthesis[40,41] semicolon[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,41] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,26] value="--foo-foofoo"
    prelude[2]: Whitespace[26,27] value=" "
    prelude[3]: SimpleBlock[27,41] value="("
      value[0]: Ident[28,37] value="min-width"
      value[1]: Colon[37,38] value=":"
      value[2]: Whitespace[38,39] value=" "
      value[3]: Number[39,40] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
@custom-media --foo-foofoo (min-width: 0);

```

## prints {"mode":"minify"}: code

```
@custom-media --foo-foofoo (width>=0);
```

## prints {"mode":"copy"}: code

```
@custom-media --foo-foofoo (min-width: 0);
```
