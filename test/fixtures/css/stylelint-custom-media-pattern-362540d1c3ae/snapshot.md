## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,23] whitespace[23,24] left-parenthesis[24,25] ident[25,34] colon[34,35] whitespace[35,36] number[36,37]integer right-parenthesis[37,38] semicolon[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,38] name="cUsToM-mEdIa" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,23] value="--foa-bar"
    prelude[2]: Whitespace[23,24] value=" "
    prelude[3]: SimpleBlock[24,38] value="("
      value[0]: Ident[25,34] value="min-width"
      value[1]: Colon[34,35] value=":"
      value[2]: Whitespace[35,36] value=" "
      value[3]: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
@custom-media --foa-bar (min-width: 0);

```

## prints {"mode":"minify"}: code

```
@custom-media --foa-bar (width>=0);
```

## prints {"mode":"copy"}: code

```
@cUsToM-mEdIa --foa-bar (min-width: 0);
```
