## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,16] whitespace[16,17] number[17,22]number whitespace[22,23] number[23,26]integer right-parenthesis[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="color" name[4,9] value[11,27]
      value: Function[11,27] name="lch" name[11,14]
        value[0]: Ident[15,16] value="_"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Number[17,22] value=19.86 value[17,22]
        value[3]: Whitespace[22,23] value=" "
        value[4]: Number[23,26] value=200 integer value[23,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(_ 19.86 200);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(_ 19.86 200)}
```

## prints {"mode":"copy"}: code

```
a { color: lch(_ 19.86 200) }
```
