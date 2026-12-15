## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,21|15,18|18,21]integer whitespace[21,22] percentage[22,24|22,23]integer whitespace[24,25] percentage[25,27|25,26]integer right-parenthesis[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="color" name[4,9] value[11,28]
      value: Function[11,28] name="hwb" name[11,14]
        value[0]: Dimension[15,21] name="deg" value=120 integer name[18,21] value[15,18]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Percentage[22,24] value=0 integer value[22,23]
        value[3]: Whitespace[24,25] value=" "
        value[4]: Percentage[25,27] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hwb(120deg 0% 0%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#0f0}
```

## prints {"mode":"copy"}: code

```
a { color: hwb(120deg 0% 0%) }
```
