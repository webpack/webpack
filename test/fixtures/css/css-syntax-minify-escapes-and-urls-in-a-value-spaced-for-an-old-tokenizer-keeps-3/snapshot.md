## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] url[14,23|18,22] dimension[23,26|23,24|24,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,26] name="background" name[3,13] value[14,26]
      value[0]: Url[14,23] value="a)b" value[18,22]
      value[1]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(a\)b)1px;
}

```

## prints {"mode":"minify"}: code

```
.a{background:url(a\)b)1px}
```

## prints {"mode":"copy"}: code

```
.a{background:url(a\)b)1px}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{background:url(a\)b) 1px}
```
