## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,22] colon[22,23] ident[23,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="keyframes" name[1,10] block[12,29]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,28] block[15,28]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,27] name="border" name[16,22] value[23,27]
        value: Ident[23,27] value="none"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    border: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{border:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{border:none}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{border:none}}
```
