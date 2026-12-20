## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[2,9]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="中"
    declarations: Declaration[3,8] name="top" name[3,6] value[7,8]
      value: Number[7,8] value=0 integer value[7,8]
```

## prints {"mode":"beautify"}: code

```
.中 {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.中{top:0}
```

## prints {"mode":"minify","declareCharset":true}: code

```
@charset "UTF-8";.中{top:0}
```

## prints {"mode":"copy"}: code

```
.中{top:0}
```
