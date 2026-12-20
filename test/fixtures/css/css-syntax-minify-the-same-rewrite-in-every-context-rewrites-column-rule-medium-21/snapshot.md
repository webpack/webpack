## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="keyframes" name[1,10] block[12,34]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,33] block[15,33]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,32] name="column-rule" name[16,27] value[28,32]
        value: Ident[28,32] value="none"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    column-rule: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{column-rule:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{column-rule:none}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{column-rule:none}}
```
