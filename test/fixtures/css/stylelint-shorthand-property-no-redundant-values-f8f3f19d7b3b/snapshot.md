## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] number[21,22]integer semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="inset" name[4,9] value[11,22]
      value[0]: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
      value[5]: Whitespace[20,21] value=" "
      value[6]: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 1px 0 1px 0;
}

```

## prints {"mode":"minify"}: code

```
a{inset:1px 0}
```

## prints {"mode":"copy"}: code

```
a { inset: 1px 0 1px 0; }
```
