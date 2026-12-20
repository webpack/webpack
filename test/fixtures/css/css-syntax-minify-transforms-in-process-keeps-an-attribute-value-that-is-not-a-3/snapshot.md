## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,11|8,10] right-square-bracket[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] ident[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[12,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,12] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,11] value="1x" value[8,10]
    declarations: Declaration[13,16] name="b" name[13,14] value[15,16]
      value: Ident[15,16] value="c"
```

## prints {"mode":"beautify"}: code

```
a[href="1x"] {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a[href="1x"]{b:c}
```

## prints {"mode":"copy"}: code

```
a[href="1x"]{b:c}
```
