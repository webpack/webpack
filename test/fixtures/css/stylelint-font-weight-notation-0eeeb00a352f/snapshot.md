## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] number[26,31]number semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="font-face" name[1,10] block[11,34]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,31] name="font-weight" name[13,24] value[26,31]
      value: Number[26,31] value=400.5 value[26,31]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: 400.5;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:400.5}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: 400.5; }
```
