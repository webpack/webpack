## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] string[7,13|8,12] right-square-bracket[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] ident[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[14,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,14] value="["
      value[0]: Ident[2,6] value="href"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,13] value="ab\\" value[8,12]
    declarations: Declaration[15,18] name="b" name[15,16] value[17,18]
      value: Ident[17,18] value="c"
```

## prints {"mode":"beautify"}: code

```
a[href="ab\\"] {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a[href="ab\\"]{b:c}
```

## prints {"mode":"copy"}: code

```
a[href="ab\\"]{b:c}
```
