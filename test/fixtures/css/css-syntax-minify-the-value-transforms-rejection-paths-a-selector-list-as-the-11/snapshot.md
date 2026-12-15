## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,7] delim[7,8] string[8,13|9,12] right-square-bracket[13,14] comma[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[16,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,14] value="["
      value[0]: Ident[2,7] value="title"
      value[1]: Delim[7,8] value="="
      value[2]: String[8,13] value="x,y" value[9,12]
    prelude[2]: Comma[14,15] value=","
    prelude[3]: Ident[15,16] value="b"
    declarations: Declaration[17,22] name="top" name[17,20] value[21,22]
      value: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a[title="x,y"],
b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a[title="x,y"],b{top:0}
```

## prints {"mode":"copy"}: code

```
a[title="x,y"],b{top:0}
```
