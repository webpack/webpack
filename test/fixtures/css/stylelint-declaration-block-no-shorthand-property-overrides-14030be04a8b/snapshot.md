## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,34] colon[34,35] whitespace[35,36] ident[36,45] semicolon[45,46] whitespace[46,47] ident[47,57] colon[57,58] whitespace[58,59] url[59,72|63,71] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: AtRule[0,75] name="media" name[1,6] block[15,75]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="color"
    prelude[2]: Whitespace[14,15] value=" "
    declarations[0]: Declaration[17,45] name="background-repeat" name[17,34] value[36,45]
      value: Ident[36,45] value="no-repeat"
    declarations[1]: Declaration[47,72] name="background" name[47,57] value[59,72]
      value: Url[59,72] value="lion.png" value[63,71]
```

## prints {"mode":"beautify"}: code

```
@media (color) {
  background-repeat: no-repeat;
  background: url(lion.png);
}

```

## prints {"mode":"minify"}: code

```
@media (color){background-repeat:no-repeat;background:url(lion.png)}
```

## prints {"mode":"copy"}: code

```
@media (color) { background-repeat: no-repeat; background: url(lion.png); }
```
