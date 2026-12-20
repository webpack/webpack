## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,25] colon[25,26] function[26,36|26,35] dimension[36,40|36,37|37,40]integer right-parenthesis[40,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="keyframes" name[1,10] block[12,43]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,42] block[15,42]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,41] name="transform" name[16,25] value[26,41]
        value: Function[26,41] name="translate" name[26,35]
          value: Dimension[36,40] name="rem" value=1 integer name[37,40] value[36,37]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    transform: translate(1rem);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{transform:translate(1rem)}}
```
