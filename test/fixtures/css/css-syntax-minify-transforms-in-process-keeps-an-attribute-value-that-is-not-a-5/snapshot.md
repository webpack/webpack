## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] right-square-bracket[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[7,12]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,7] value="["
      value: Ident[2,6] value="href"
    declarations: Declaration[8,11] name="b" name[8,9] value[10,11]
      value: Ident[10,11] value="c"
```

## prints {"mode":"beautify"}: code

```
a[href] {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a[href]{b:c}
```

## prints {"mode":"copy"}: code

```
a[href]{b:c}
```
