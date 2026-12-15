## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,25] colon[25,26] function[26,38|26,37] function[38,43|38,42] percentage[43,45|43,44]integer whitespace[45,46] delim[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer right-parenthesis[51,52] comma[52,53] number[53,54]integer comma[54,55] function[55,60|55,59] percentage[60,62|60,61]integer whitespace[62,63] delim[63,64] whitespace[64,65] dimension[65,68|65,66|66,68]integer right-parenthesis[68,69] right-parenthesis[69,70] right-curly-bracket[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: AtRule[0,72] name="keyframes" name[1,10] block[12,72]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,71] block[15,71]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,70] name="transform" name[16,25] value[26,70]
        value: Function[26,70] name="translate3d" name[26,37]
          value[0]: Function[38,52] name="calc" name[38,42]
            value[0]: Percentage[43,45] value=0 integer value[43,44]
            value[1]: Whitespace[45,46] value=" "
            value[2]: Delim[46,47] value="+"
            value[3]: Whitespace[47,48] value=" "
            value[4]: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
          value[1]: Comma[52,53] value=","
          value[2]: Number[53,54] value=0 integer value[53,54]
          value[3]: Comma[54,55] value=","
          value[4]: Function[55,69] name="calc" name[55,59]
            value[0]: Percentage[60,62] value=0 integer value[60,61]
            value[1]: Whitespace[62,63] value=" "
            value[2]: Delim[63,64] value="+"
            value[3]: Whitespace[64,65] value=" "
            value[4]: Dimension[65,68] name="px" value=2 integer name[66,68] value[65,66]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}}
```
