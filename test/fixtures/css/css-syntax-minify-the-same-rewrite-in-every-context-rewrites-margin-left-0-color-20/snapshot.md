## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,27] colon[27,28] number[28,29]integer semicolon[29,30] ident[30,35] colon[35,36] ident[36,39] semicolon[39,40] ident[40,59] colon[59,60] dimension[60,63|60,61|61,63]integer semicolon[63,64] ident[64,71] colon[71,72] ident[72,77] right-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: AtRule[0,79] name="keyframes" name[1,10] block[12,79]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,78] block[15,78]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,29] name="margin-left" name[16,27] value[28,29]
        value: Number[28,29] value=0 integer value[28,29]
      declarations[1]: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
      declarations[2]: Declaration[40,63] name="margin-inline-start" name[40,59] value[60,63]
        value: Dimension[60,63] name="px" value=8 integer name[61,63] value[60,61]
      declarations[3]: Declaration[64,77] name="display" name[64,71] value[72,77]
        value: Ident[72,77] value="block"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    margin-left: 0;
    color: red;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{margin-left:0;color:red;margin-inline-start:8px;display:block}}
```
