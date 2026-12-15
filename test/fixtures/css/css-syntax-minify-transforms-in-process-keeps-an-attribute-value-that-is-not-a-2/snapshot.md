## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,9|8,8] right-square-bracket[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[10,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,10] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,9] value[8,8]
    declarations: Declaration[11,14] name="b" name[11,12] value[13,14]
      value: Ident[13,14] value="c"
```

## prints {"mode":"beautify"}: code

```
a[href=""] {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a[href=""]{b:c}
```

## prints {"mode":"copy"}: code

```
a[href=""]{b:c}
```
