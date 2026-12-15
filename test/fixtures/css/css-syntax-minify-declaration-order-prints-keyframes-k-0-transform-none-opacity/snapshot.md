## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,25] colon[25,26] ident[26,30] semicolon[30,31] ident[31,38] colon[38,39] number[39,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="keyframes" name[1,10] block[12,42]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,41] block[15,41]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,30] name="transform" name[16,25] value[26,30]
        value: Ident[26,30] value="none"
      declarations[1]: Declaration[31,40] name="opacity" name[31,38] value[39,40]
        value: Number[39,40] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    transform: none;
    opacity: 0;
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
@keyframes k{0%{transform:none;opacity:0}}
```
