## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] number[11,12]integer whitespace[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer delim[20,21] ident[21,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,30] name="padding" important name[3,10] value[11,20]
      value[0]: Number[11,12] value=0 integer value[11,12]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Dimension[13,16] name="px" value=2 integer name[14,16] value[13,14]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Dimension[17,20] name="px" value=2 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding: 0 2px 2px !important;
}

```

## prints {"mode":"minify"}: code

```
.a{padding:0 2px 2px!important}
```

## prints {"mode":"copy"}: code

```
.a{padding:0 2px 2px!important}
```
