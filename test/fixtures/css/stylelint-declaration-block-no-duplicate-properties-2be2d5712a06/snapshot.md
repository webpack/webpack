## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer whitespace[16,17] dimension[17,21|17,19|19,21]integer semicolon[21,22] whitespace[22,23] ident[23,29] colon[29,30] whitespace[30,31] dimension[31,35|31,33|33,35]integer whitespace[35,36] dimension[36,40|36,38|38,40]integer semicolon[40,41] whitespace[41,42] ident[42,49] colon[49,50] whitespace[50,51] number[51,52]integer semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,21] name="margin" name[4,10] value[12,21]
      value[0]: Dimension[12,16] name="vw" value=10 integer name[14,16] value[12,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,21] name="vw" value=10 integer name[19,21] value[17,19]
    declarations[1]: Declaration[23,40] name="margin" name[23,29] value[31,40]
      value[0]: Dimension[31,35] name="vw" value=10 integer name[33,35] value[31,33]
      value[1]: Whitespace[35,36] value=" "
      value[2]: Dimension[36,40] name="vw" value=10 integer name[38,40] value[36,38]
    declarations[2]: Declaration[42,52] name="padding" name[42,49] value[51,52]
      value: Number[51,52] value=0 integer value[51,52]
```

## prints {"mode":"beautify"}: code

```
p {
  margin: 10vw 10vw;
  margin: 10vw 10vw;
  padding: 0;
}

```

## prints {"mode":"minify"}: code

```
p{margin:10vw;padding:0}
```

## prints {"mode":"copy"}: code

```
p { margin: 10vw 10vw; margin: 10vw 10vw; padding: 0; }
```
