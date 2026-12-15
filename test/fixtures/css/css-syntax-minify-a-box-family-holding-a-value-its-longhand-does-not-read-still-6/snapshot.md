## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,25|19,24] ident[25,35] whitespace[35,36] number[36,37]integer whitespace[37,38] number[38,39]integer whitespace[39,40] number[40,41]integer right-parenthesis[41,42] semicolon[42,43] ident[43,61] colon[61,62] ident[62,65] semicolon[65,66] ident[66,85] colon[85,86] ident[86,89] semicolon[89,90] ident[90,107] colon[107,108] ident[108,111] right-curly-bracket[111,112] end=112
```

## parses: tree

```
Stylesheet[0,112]
  rules: QualifiedRule[0,112] block[1,112]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,42] name="border-top-color" name[2,18] value[19,42]
      value: Function[19,42] name="color" name[19,24]
        value[0]: Ident[25,35] value="display-p3"
        value[1]: Whitespace[35,36] value=" "
        value[2]: Number[36,37] value=1 integer value[36,37]
        value[3]: Whitespace[37,38] value=" "
        value[4]: Number[38,39] value=0 integer value[38,39]
        value[5]: Whitespace[39,40] value=" "
        value[6]: Number[40,41] value=0 integer value[40,41]
    declarations[1]: Declaration[43,65] name="border-right-color" name[43,61] value[62,65]
      value: Ident[62,65] value="red"
    declarations[2]: Declaration[66,89] name="border-bottom-color" name[66,85] value[86,89]
      value: Ident[86,89] value="red"
    declarations[3]: Declaration[90,111] name="border-left-color" name[90,107] value[108,111]
      value: Ident[108,111] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-color: color(display-p3 1 0 0);
  border-right-color: red;
  border-bottom-color: red;
  border-left-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:color(display-p3 1 0 0)red red}
```

## prints {"mode":"copy"}: code

```
a{border-top-color:color(display-p3 1 0 0);border-right-color:red;border-bottom-color:red;border-left-color:red}
```
