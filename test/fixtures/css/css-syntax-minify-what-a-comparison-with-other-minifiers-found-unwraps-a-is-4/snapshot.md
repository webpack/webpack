## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] colon[6,7] ident[7,12] right-parenthesis[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[15,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,13] name="is" name[3,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Ident[7,12] value="hover"
    prelude[4]: Delim[13,14] value=">"
    prelude[5]: Ident[14,15] value="b"
    declarations: Declaration[16,19] name="x" name[16,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
.a:is(:hover) > b {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:hover>b{x:1}
```

## prints {"mode":"copy"}: code

```
.a:is(:hover)>b{x:1}
```
