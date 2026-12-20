## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] percentage[17,23|17,22]number whitespace[23,24] number[24,29]number whitespace[29,30] dimension[30,35|30,32|32,35]integer right-parenthesis[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="color" name[4,9] value[11,36]
      value: Function[11,36] name="oklch" name[11,16]
        value[0]: Percentage[17,23] value=56.29 value[17,22]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Number[24,29] value=19.86 value[24,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Dimension[30,35] name="deg" value=10 integer name[32,35] value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(56.29% 19.86 10deg);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(56.29% 19.86 10deg)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(56.29% 19.86 10deg) }
```
