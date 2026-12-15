## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,14|8,13] right-square-bracket[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] ident[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[15,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,15] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,14] value="a\\bc" value[8,13]
    declarations: Declaration[16,19] name="b" name[16,17] value[18,19]
      value: Ident[18,19] value="c"
```

## prints {"mode":"beautify"}: code

```
a[href="a\\bc"] {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a[href="a\\bc"]{b:c}
```

## prints {"mode":"copy"}: code

```
a[href="a\\bc"]{b:c}
```
