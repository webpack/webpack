## tokenizes: tokens

```
delim[0,1] ident[1,8] left-curly-bracket[8,9] ident[9,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[8,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="1a"
    declarations: Declaration[9,14] name="top" name[9,12] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
.\31\61   {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.\31 a{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.\31 a{top:0}
```

## prints {"mode":"copy"}: code

```
.\31\61 {top:0}
```
