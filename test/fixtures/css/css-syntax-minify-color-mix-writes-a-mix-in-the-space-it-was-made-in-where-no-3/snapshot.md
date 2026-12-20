## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] whitespace[25,26] function[26,30|26,29] percentage[30,33|30,32]integer whitespace[33,34] number[34,36]integer whitespace[36,37] number[37,40]integer right-parenthesis[40,41] comma[41,42] whitespace[42,43] function[43,47|43,46] percentage[47,50|47,49]integer whitespace[50,51] number[51,54]integer whitespace[54,55] number[55,57]integer right-parenthesis[57,58] right-parenthesis[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[1,60]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,59] name="color" name[2,7] value[8,59]
      value: Function[8,59] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="lab"
        value[3]: Comma[24,25] value=","
        value[4]: Whitespace[25,26] value=" "
        value[5]: Function[26,41] name="lab" name[26,29]
          value[0]: Percentage[30,33] value=80 integer value[30,32]
          value[1]: Whitespace[33,34] value=" "
          value[2]: Number[34,36] value=90 integer value[34,36]
          value[3]: Whitespace[36,37] value=" "
          value[4]: Number[37,40] value=-70 integer value[37,40]
        value[6]: Comma[41,42] value=","
        value[7]: Whitespace[42,43] value=" "
        value[8]: Function[43,58] name="lab" name[43,46]
          value[0]: Percentage[47,50] value=60 integer value[47,49]
          value[1]: Whitespace[50,51] value=" "
          value[2]: Number[51,54] value=-50 integer value[51,54]
          value[3]: Whitespace[54,55] value=" "
          value[4]: Number[55,57] value=60 integer value[55,57]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in lab, lab(80% 90 -70), lab(60% -50 60));
}

```

## prints {"mode":"minify"}: code

```
a{color:lab(70 20 -5)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in lab, lab(80% 90 -70), lab(60% -50 60))}
```
