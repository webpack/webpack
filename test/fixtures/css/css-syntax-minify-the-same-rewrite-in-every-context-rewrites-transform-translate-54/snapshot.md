## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,25] colon[25,26] function[26,37|26,36] function[37,42|37,41] percentage[42,44|42,43]integer whitespace[44,45] delim[45,46] whitespace[46,47] dimension[47,50|47,48|48,50]integer right-parenthesis[50,51] right-parenthesis[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="keyframes" name[1,10] block[12,54]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,53] block[15,53]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,52] name="transform" name[16,25] value[26,52]
        value: Function[26,52] name="translateZ" name[26,36]
          value: Function[37,51] name="calc" name[37,41]
            value[0]: Percentage[42,44] value=0 integer value[42,43]
            value[1]: Whitespace[44,45] value=" "
            value[2]: Delim[45,46] value="+"
            value[3]: Whitespace[46,47] value=" "
            value[4]: Dimension[47,50] name="px" value=1 integer name[48,50] value[47,48]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{transform:translateZ(calc(0% + 1px))}}
```
