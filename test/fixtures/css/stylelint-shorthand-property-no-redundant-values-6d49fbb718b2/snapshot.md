## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] number[16,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer whitespace[21,22] number[22,23]integer semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="margin" name[4,10] value[12,23]
      value[0]: Dimension[12,15] name="em" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Number[16,17] value=0 integer value[16,17]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Dimension[18,21] name="em" value=2 integer name[19,21] value[18,19]
      value[5]: Whitespace[21,22] value=" "
      value[6]: Number[22,23] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1em 0 2em 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1em 0 2em}
```

## prints {"mode":"copy"}: code

```
a { margin: 1em 0 2em 0; }
```
