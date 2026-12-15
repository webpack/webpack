## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,19]integer whitespace[19,20] percentage[20,23|20,22]integer whitespace[23,24] percentage[24,27|24,26]integer right-parenthesis[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="color" name[4,9] value[11,28]
      value: Function[11,28] name="HSLA" name[11,15]
        value[0]: Number[16,19] value=270 integer value[16,19]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Percentage[20,23] value=60 integer value[20,22]
        value[3]: Whitespace[23,24] value=" "
        value[4]: Percentage[24,27] value=70 integer value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(270 60% 70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsla(270 60% 70%)}
```

## prints {"mode":"copy"}: code

```
a { color: HSLA(270 60% 70%) }
```
