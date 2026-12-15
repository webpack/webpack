## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] number[12,13]integer whitespace[13,14] number[14,15]integer whitespace[15,16] number[16,17]integer whitespace[17,18] dimension[18,23|18,20|20,23]integer semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="margin" name[4,10] value[12,23]
      value[0]: Number[12,13] value=0 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Number[14,15] value=0 integer value[14,15]
      value[3]: Whitespace[15,16] value=" "
      value[4]: Number[16,17] value=0 integer value[16,17]
      value[5]: Whitespace[17,18] value=" "
      value[6]: Dimension[18,23] name="reM" value=20 integer name[20,23] value[18,20]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 0 0 20rem;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 0 0 20rem}
```

## prints {"mode":"copy"}: code

```
a { margin: 0 0 0 20reM; }
```
