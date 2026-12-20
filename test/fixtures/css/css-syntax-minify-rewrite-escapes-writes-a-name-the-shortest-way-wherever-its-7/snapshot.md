## tokenizes: tokens

```
delim[0,1] ident[1,9] left-curly-bracket[9,10] ident[10,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[9,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,9] value="1ab"
    declarations: Declaration[10,15] name="top" name[10,13] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
.\31\61 b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.\31 ab{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.\31 ab{top:0}
```

## prints {"mode":"copy"}: code

```
.\31\61 b{top:0}
```
