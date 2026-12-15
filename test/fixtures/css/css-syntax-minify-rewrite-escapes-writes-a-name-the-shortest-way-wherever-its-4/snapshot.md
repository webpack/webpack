## tokenizes: tokens

```
delim[0,1] ident[1,5] delim[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[7,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="1"
    prelude[2]: Delim[5,6] value="."
    prelude[3]: Ident[6,7] value="b"
    declarations: Declaration[8,13] name="top" name[8,11] value[12,13]
      value: Number[12,13] value=0 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
.\31 .b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.\31 .b{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.\31 .b{top:0}
```

## prints {"mode":"copy"}: code

```
.\31 .b{top:0}
```
