## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] number[21,24]number right-parenthesis[24,25] whitespace[25,26] function[26,36|26,35] percentage[36,41|36,40]integer comma[41,42] whitespace[42,43] percentage[43,48|43,47]integer right-parenthesis[48,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="transform" name[4,13] value[15,49]
      value[0]: Function[15,25] name="scale" name[15,20]
        value: Number[21,24] value=0.5 value[21,24]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Function[26,49] name="translate" name[26,35]
        value[0]: Percentage[36,41] value=-100 integer value[36,40]
        value[1]: Comma[41,42] value=","
        value[2]: Whitespace[42,43] value=" "
        value[3]: Percentage[43,48] value=-100 integer value[43,47]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(0.5) translate(-100%, -100%);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(.5)translate(-100%,-100%)}
```

## prints {"mode":"copy"}: code

```
a { transform: scale(0.5) translate(-100%, -100%); }
```
