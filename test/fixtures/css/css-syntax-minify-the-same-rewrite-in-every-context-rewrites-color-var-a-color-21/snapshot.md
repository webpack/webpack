## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,21] colon[21,22] function[22,26|22,25] ident[26,29] right-parenthesis[29,30] right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="keyframes" name[1,10] block[12,32]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,31] block[15,31]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,30] name="color" name[16,21] value[22,30]
        value: Function[22,30] name="var" name[22,25]
          value: Ident[26,29] value="--b"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{color:var(--b)}}
```
