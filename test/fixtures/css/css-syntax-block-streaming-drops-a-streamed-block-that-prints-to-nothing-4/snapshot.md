## tokenizes: tokens

```
length 605621, sha256 97f5d7797747eb30
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] right-curly-bracket[13,14] delim[14,15] ident[15,17] left-curly-bracket[17,18]
…
-bracket[46889,46890] right-curly-bracket[46890,46891] delim[46891,46892] ident[46892,46897] left-curly-bracket[46897,46898] right-curly-bracket[46898,46899] right-curly-bracket[46899,46900] end=46900
```

## parses: tree

```
length 951445, sha256 ba77bbbc26f160f7
Stylesheet[0,46900]
  rules: AtRule[0,46900] name="layer" name[1,6] block[8,46900]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,14] bloc
…
de[1]: Ident[46884,46889] value="e5998"
    rules[5999]: QualifiedRule[46891,46899] block[46897,46899]
      prelude[0]: Delim[46891,46892] value="."
      prelude[1]: Ident[46892,46897] value="e5999"
```

## prints {"mode":"minify"}: code

```
@layer a{}
```

## prints {"mode":"minify","check":{"fixture":"short"}}: code

```
@layer a{}
```

## prints {"mode":"minify","check":{"fixture":"short"}}: check

```
{"code":"@layer a{}"}
```
