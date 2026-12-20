## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,17|12,14|14,17]integer whitespace[17,18] dimension[18,23|18,20|20,23]integer semicolon[23,24] whitespace[24,25] ident[25,31] colon[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer whitespace[37,38] dimension[38,42|38,40|40,42]integer semicolon[42,43] whitespace[43,44] ident[44,51] colon[51,52] whitespace[52,53] number[53,54]integer semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="margin" name[4,10] value[12,23]
      value[0]: Dimension[12,17] name="dvw" value=10 integer name[14,17] value[12,14]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,23] name="dvw" value=10 integer name[20,23] value[18,20]
    declarations[1]: Declaration[25,42] name="margin" name[25,31] value[33,42]
      value[0]: Dimension[33,37] name="vw" value=10 integer name[35,37] value[33,35]
      value[1]: Whitespace[37,38] value=" "
      value[2]: Dimension[38,42] name="vw" value=10 integer name[40,42] value[38,40]
    declarations[2]: Declaration[44,54] name="padding" name[44,51] value[53,54]
      value: Number[53,54] value=0 integer value[53,54]
```

## prints {"mode":"beautify"}: code

```
p {
  margin: 10dvw 10dvw;
  margin: 10vw 10vw;
  padding: 0;
}

```

## prints {"mode":"minify"}: code

```
p{margin:10dvw;margin:10vw;padding:0}
```

## prints {"mode":"copy"}: code

```
p { margin: 10dvw 10dvw; margin: 10vw 10vw; padding: 0; }
```
