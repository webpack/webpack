## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,21] colon[21,22] function[22,26|22,25] ident[26,29] right-parenthesis[29,30] semicolon[30,31] ident[31,36] colon[36,37] function[37,41|37,40] ident[41,44] right-parenthesis[44,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="keyframes" name[1,10] block[12,47]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,46] block[15,46]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,30] name="color" name[16,21] value[22,30]
        value: Function[22,30] name="var" name[22,25]
          value: Ident[26,29] value="--a"
      declarations[1]: Declaration[31,45] name="color" name[31,36] value[37,45]
        value: Function[37,45] name="var" name[37,40]
          value: Ident[41,44] value="--b"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{color:var(--a);color:var(--b)}}
```
