## tokenizes: tokens

```
at-keyword[0,15|1,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,25] colon[25,26] whitespace[26,27] number[27,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="starting-style" name[1,15] block[16,31]
    prelude: Whitespace[15,16] value=" "
    declarations: Declaration[18,28] name="opacity" name[18,25] value[27,28]
      value: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  opacity: 0;
}

```

## prints {"mode":"minify"}: code

```
@starting-style{opacity:0}
```

## prints {"mode":"copy"}: code

```
@starting-style { opacity: 0; }
```
