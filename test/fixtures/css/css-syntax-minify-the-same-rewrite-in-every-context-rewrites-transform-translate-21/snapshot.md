## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,25] colon[25,26] function[26,36|26,35] dimension[36,39|36,37|37,39]integer comma[39,40] dimension[40,44|40,42|42,44]integer right-parenthesis[44,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="keyframes" name[1,10] block[12,47]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,46] block[15,46]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations: Declaration[16,45] name="transform" name[16,25] value[26,45]
        value: Function[26,45] name="translate" name[26,35]
          value[0]: Dimension[36,39] name="px" value=1 integer name[37,39] value[36,37]
          value[1]: Comma[39,40] value=","
          value[2]: Dimension[40,44] name="vw" value=-2 integer name[42,44] value[40,42]
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{transform:translate(1px,-2vw)}}
```
