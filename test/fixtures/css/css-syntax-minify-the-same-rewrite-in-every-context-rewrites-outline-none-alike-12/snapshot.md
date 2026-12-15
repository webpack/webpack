## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,23] colon[23,24] ident[24,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="keyframes" name[1,10] block[12,30]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,29] block[15,29]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,28] name="outline" name[16,23] value[24,28]
        value: Ident[24,28] value="none"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    outline: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{outline:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{outline:none}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{outline:none}}
```
