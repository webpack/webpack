## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,23] colon[23,24] dimension[24,27|24,25|25,27]integer semicolon[27,28] ident[28,35] colon[35,36] function[36,40|36,39] ident[40,59] right-parenthesis[59,60] right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="keyframes" name[1,10] block[12,62]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,61] block[15,61]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,27] name="padding" name[16,23] value[24,27]
        value: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
      declarations[1]: Declaration[28,60] name="padding" name[28,35] value[36,60]
        value: Function[36,60] name="env" name[36,39]
          value: Ident[40,59] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{padding:1px;padding:env(safe-area-inset-top)}}
```
