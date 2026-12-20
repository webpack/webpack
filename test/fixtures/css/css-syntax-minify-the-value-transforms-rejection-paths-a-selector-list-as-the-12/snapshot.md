## tokenizes: tokens

```
delim[0,1] comma[1,2] colon[2,3] ident[3,8] comma[8,9] colon[9,10] ident[10,16] left-curly-bracket[16,17] ident[17,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[16,23]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="after"
    prelude[4]: Comma[8,9] value=","
    prelude[5]: Colon[9,10] value=":"
    prelude[6]: Ident[10,16] value="before"
    declarations: Declaration[17,22] name="top" name[17,20] value[21,22]
      value: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
*,
:after,
:before {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
*,:after,:before{top:0}
```

## prints {"mode":"copy"}: code

```
*,:after,:before{top:0}
```
