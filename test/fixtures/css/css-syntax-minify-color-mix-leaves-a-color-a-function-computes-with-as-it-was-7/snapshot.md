## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,19|8,18] function[19,23|19,22] number[23,29]number whitespace[29,30] percentage[30,35|30,34]number whitespace[35,36] percentage[36,42|36,41]number right-parenthesis[42,43] comma[43,44] ident[44,47] right-parenthesis[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,48] name="color" name[2,7] value[8,48]
      value: Function[8,48] name="light-dark" name[8,18]
        value[0]: Function[19,43] name="hsl" name[19,22]
          value[0]: Number[23,29] value=209.32 value[23,29]
          value[1]: Whitespace[29,30] value=" "
          value[2]: Percentage[30,35] value=16.5 value[30,34]
          value[3]: Whitespace[35,36] value=" "
          value[4]: Percentage[36,42] value=53.41 value[36,41]
        value[1]: Comma[43,44] value=","
        value[2]: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: light-dark(hsl(209.32 16.5% 53.41%), red);
}

```

## prints {"mode":"minify"}: code

```
a{color:light-dark(#75899c,red)}
```

## prints {"mode":"copy"}: code

```
a{color:light-dark(hsl(209.32 16.5% 53.41%),red)}
```
