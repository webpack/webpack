## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] delim[7,8] string[8,16|9,15] right-square-bracket[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[17,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,17] value="["
      value[0]: Ident[2,6] value="HREF"
      value[1]: Delim[6,7] value="^"
      value[2]: Delim[7,8] value="="
      value[3]: String[8,16] value="HTTP x" value[9,15]
    declarations: Declaration[18,21] name="b" name[18,19] value[20,21]
      value: Ident[20,21] value="c"
```

## prints {"mode":"beautify"}: code

```
a[HREF^="HTTP x"] {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a[HREF^="HTTP x"]{b:c}
```

## prints {"mode":"copy"}: code

```
a[HREF^="HTTP x"]{b:c}
```
