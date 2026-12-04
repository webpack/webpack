## tokenizes: tokens

```
length 605781, sha256 124254f6b4b33bca
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] right-curly-bracket[13,14] delim[14,15] ident[15,17] left-curly-bracket[17,18]
…
lim[46899,46900] ident[46900,46904] left-curly-bracket[46904,46905] ident[46905,46910] colon[46910,46911] ident[46911,46914] right-curly-bracket[46914,46915] right-curly-bracket[46915,46916] end=46916
```

## parses: tree

```
length 951746, sha256 936fd7dab3d820a6
Stylesheet[0,46916]
  rules: AtRule[0,46916] name="media" name[1,6] block[8,46916]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,14] bloc
…
value="."
      prelude[1]: Ident[46900,46904] value="keep"
      declarations: Declaration[46905,46914] name="color" name[46905,46910] value[46911,46914]
        value: Ident[46911,46914] value="red"
```

## prints {"mode":"minify"}: code

```
@media a{.keep{color:red}}
```

## prints {"mode":"minify","check":{"fixture":"short"}}: code

```
@media a{.keep{color:red}}
```

## prints {"mode":"minify","check":{"fixture":"short"}}: check

```
{"code":"@media a{.keep{color:red}}"}
```
