## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,25] colon[25,26] whitespace[26,27] ident[27,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="FONT-FACE" name[1,10] block[11,34]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,31] name="FONT-DISPLAY" name[13,25] value[27,31]
      value: Ident[27,31] value="AUTO"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-display: auto;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-display:AUTO}
```

## prints {"mode":"copy"}: code

```
@FONT-FACE { FONT-DISPLAY: AUTO; }
```
