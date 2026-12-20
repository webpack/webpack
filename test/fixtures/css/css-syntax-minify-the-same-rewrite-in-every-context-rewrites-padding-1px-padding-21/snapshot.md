## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,23] colon[23,24] function[24,28|24,27] ident[28,47] right-parenthesis[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="keyframes" name[1,10] block[12,50]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,49] block[15,49]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,48] name="padding" name[16,23] value[24,48]
        value: Function[24,48] name="env" name[24,27]
          value: Ident[28,47] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{padding:env(safe-area-inset-top)}}
```
