## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,22] colon[22,23] number[23,24]integer semicolon[24,25] ident[25,32] colon[32,33] number[33,34]integer semicolon[34,35] ident[35,45] colon[45,46] ident[46,50] semicolon[50,51] ident[51,62] colon[62,63] dimension[63,68|63,66|66,68]integer right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: AtRule[0,70] name="keyframes" name[1,10] block[12,70]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,69] block[15,69]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,24] name="margin" name[16,22] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
      declarations[1]: Declaration[25,34] name="padding" name[25,32] value[33,34]
        value: Number[33,34] value=0 integer value[33,34]
      declarations[2]: Declaration[35,50] name="list-style" name[35,45] value[46,50]
        value: Ident[46,50] value="none"
      declarations[3]: Declaration[51,68] name="margin-left" name[51,62] value[63,68]
        value: Dimension[63,68] name="px" value=-15 integer name[66,68] value[63,66]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    margin: 0;
    padding: 0;
    list-style: none;
    margin-left: -15px;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{margin:0;padding:0;list-style:none;margin-left:-15px}}
```
