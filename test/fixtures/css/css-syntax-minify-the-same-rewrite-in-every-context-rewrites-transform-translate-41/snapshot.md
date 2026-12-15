## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,25] colon[25,26] function[26,37|26,36] function[37,42|37,41] dimension[42,46|42,43|43,46]integer whitespace[46,47] delim[47,48] whitespace[48,49] percentage[49,51|49,50]integer right-parenthesis[51,52] right-parenthesis[52,53] right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="keyframes" name[1,10] block[12,55]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,54] block[15,54]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,53] name="transform" name[16,25] value[26,53]
        value: Function[26,53] name="translateX" name[26,36]
          value: Function[37,52] name="calc" name[37,41]
            value[0]: Dimension[42,46] name="rem" value=1 integer name[43,46] value[42,43]
            value[1]: Whitespace[46,47] value=" "
            value[2]: Delim[47,48] value="-"
            value[3]: Whitespace[48,49] value=" "
            value[4]: Percentage[49,51] value=0 integer value[49,50]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    transform: translateX(calc(1rem - 0%));
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{transform:translateX(calc(1rem - 0%))}}
```
