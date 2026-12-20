## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,21] colon[21,22] function[22,27|22,26] function[27,31|27,30] ident[31,34] right-parenthesis[34,35] delim[35,36] number[36,37]integer right-parenthesis[37,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="keyframes" name[1,10] block[12,40]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,39] block[15,39]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,38] name="width" name[16,21] value[22,38]
        value: Function[22,38] name="calc" name[22,26]
          value[0]: Function[27,35] name="var" name[27,30]
            value: Ident[31,34] value="--w"
          value[1]: Delim[35,36] value="*"
          value[2]: Number[36,37] value=2 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{width:calc(var(--w)*2)}}
```
