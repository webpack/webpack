## tokenizes: tokens

```
delim[0,1] colon[1,2] colon[2,3] colon[3,4] ident[4,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[10,15]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,10] value="before"
    declarations: Declaration[11,14] name="x" name[11,12] value[13,14]
      value: Ident[13,14] value="y"
```

## prints {"mode":"beautify"}: code

```
*:::before {
  x: y;
}

```

## prints {"mode":"minify"}: code

```
:::before{x:y}
```

## prints {"mode":"copy"}: code

```
*:::before{x:y}
```
