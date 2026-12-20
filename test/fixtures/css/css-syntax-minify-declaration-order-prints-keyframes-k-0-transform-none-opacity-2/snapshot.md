## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,23] colon[23,24] number[24,25]integer semicolon[25,26] ident[26,35] colon[35,36] ident[36,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="keyframes" name[1,10] block[12,42]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,41] block[15,41]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,25] name="opacity" name[16,23] value[24,25]
        value: Number[24,25] value=0 integer value[24,25]
      declarations[1]: Declaration[26,40] name="transform" name[26,35] value[36,40]
        value: Ident[36,40] value="none"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    opacity: 0;
    transform: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{opacity:0;transform:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{opacity:0;transform:none}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{opacity:0;transform:none}}
```
