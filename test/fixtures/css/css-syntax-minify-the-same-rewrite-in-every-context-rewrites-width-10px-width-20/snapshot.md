## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,21] colon[21,22] dimension[22,26|22,24|24,26]integer semicolon[26,27] ident[27,32] colon[32,33] function[33,38|33,37] function[38,42|38,41] ident[42,45] right-parenthesis[45,46] delim[46,47] number[47,48]integer right-parenthesis[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="keyframes" name[1,10] block[12,51]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,50] block[15,50]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,26] name="width" name[16,21] value[22,26]
        value: Dimension[22,26] name="px" value=10 integer name[24,26] value[22,24]
      declarations[1]: Declaration[27,49] name="width" name[27,32] value[33,49]
        value: Function[33,49] name="calc" name[33,37]
          value[0]: Function[38,46] name="var" name[38,41]
            value: Ident[42,45] value="--w"
          value[1]: Delim[46,47] value="*"
          value[2]: Number[47,48] value=2 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{width:10px;width:calc(var(--w)*2)}}
```
