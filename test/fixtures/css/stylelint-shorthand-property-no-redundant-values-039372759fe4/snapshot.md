## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] number[23,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="margin" name[4,10] value[12,24]
      value[0]: Dimension[12,16] name="em" value=-1 integer name[14,16] value[12,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Number[17,18] value=0 integer value[17,18]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Dimension[19,22] name="em" value=2 integer name[20,22] value[19,20]
      value[5]: Whitespace[22,23] value=" "
      value[6]: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: -1em 0 2em 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin:-1em 0 2em}
```

## prints {"mode":"copy"}: code

```
a { margin: -1em 0 2em 0; }
```
