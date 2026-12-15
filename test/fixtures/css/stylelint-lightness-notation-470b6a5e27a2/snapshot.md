## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] percentage[17,20|17,19]integer whitespace[20,21] number[21,24]number whitespace[24,25] number[25,28]integer right-parenthesis[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,29]
      value: Function[11,29] name="oklch" name[11,16]
        value[0]: Percentage[17,20] value=70 integer value[17,19]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Number[21,24] value=0.1 value[21,24]
        value[3]: Whitespace[24,25] value=" "
        value[4]: Number[25,28] value=241 integer value[25,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(70% 0.1 241);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(70% .1 241)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(70% 0.1 241) }
```
