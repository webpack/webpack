## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,27] colon[27,28] ident[28,34] whitespace[34,35] ident[35,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="keyframes" name[1,10] block[12,41]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,40] block[15,40]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,39] name="column-rule" name[16,27] value[28,39]
        value[0]: Ident[28,34] value="medium"
        value[1]: Whitespace[34,35] value=" "
        value[2]: Ident[35,39] value="none"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    column-rule: medium none;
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
@keyframes k{0%{column-rule:medium none}}
```
