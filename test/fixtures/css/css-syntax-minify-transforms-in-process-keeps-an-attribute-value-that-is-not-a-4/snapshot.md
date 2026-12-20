## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,10|8,9] right-square-bracket[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] ident[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[11,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,11] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,10] value="-" value[8,9]
    declarations: Declaration[12,15] name="b" name[12,13] value[14,15]
      value: Ident[14,15] value="c"
```

## prints {"mode":"beautify"}: code

```
a[href="-"] {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a[href="-"]{b:c}
```

## prints {"mode":"copy"}: code

```
a[href="-"]{b:c}
```
