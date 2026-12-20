## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,27] colon[27,28] whitespace[28,29] ident[29,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="-ms-viewport" name[1,13] block[14,41]
    prelude: Whitespace[13,14] value=" "
    declarations: Declaration[16,38] name="orientation" name[16,27] value[29,38]
      value: Ident[29,38] value="landscape"
```

## prints {"mode":"beautify"}: code

```
@-ms-viewport {
  orientation: landscape;
}

```

## prints {"mode":"minify"}: code

```
@-ms-viewport{orientation:landscape}
```

## prints {"mode":"copy"}: code

```
@-ms-viewport { orientation: landscape; }
```
