## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,25] colon[25,26] function[26,38|26,37] dimension[38,41|38,39|39,41]integer comma[41,42] number[42,43]integer comma[43,44] function[44,49|44,48] percentage[49,51|49,50]integer whitespace[51,52] delim[52,53] whitespace[53,54] dimension[54,57|54,55|55,57]integer right-parenthesis[57,58] right-parenthesis[58,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="keyframes" name[1,10] block[12,61]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,60] block[15,60]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,59] name="transform" name[16,25] value[26,59]
        value: Function[26,59] name="translate3d" name[26,37]
          value[0]: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
          value[1]: Comma[41,42] value=","
          value[2]: Number[42,43] value=0 integer value[42,43]
          value[3]: Comma[43,44] value=","
          value[4]: Function[44,58] name="calc" name[44,48]
            value[0]: Percentage[49,51] value=0 integer value[49,50]
            value[1]: Whitespace[51,52] value=" "
            value[2]: Delim[52,53] value="+"
            value[3]: Whitespace[53,54] value=" "
            value[4]: Dimension[54,57] name="px" value=2 integer name[55,57] value[54,55]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    transform: translate3d(1px, 0, calc(0% + 2px));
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
@keyframes k{0%{transform:translate3d(1px,0,calc(0% + 2px))}}
```
