## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="keyframes" name[1,10] block[12,35]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,34] block[15,34]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,33] name="border-block" name[16,28] value[29,33]
        value: Ident[29,33] value="none"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    border-block: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{border-block:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{border-block:none}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{border-block:none}}
```
