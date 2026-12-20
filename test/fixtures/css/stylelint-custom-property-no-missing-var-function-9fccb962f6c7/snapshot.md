## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] number[21,22]integer semicolon[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] function[31,34|31,33] function[34,40|34,39] ident[40,45] colon[45,46] whitespace[46,47] number[47,48]integer right-parenthesis[48,49] colon[49,50] whitespace[50,51] function[51,54|51,53] function[54,60|54,59] ident[60,65] colon[65,66] whitespace[66,67] number[67,68]integer right-parenthesis[68,69] colon[69,70] whitespace[70,71] ident[71,74] semicolon[74,75] whitespace[75,76] ident[76,80] colon[80,81] whitespace[81,82] ident[82,86] semicolon[86,87] right-parenthesis[87,88] semicolon[88,89] whitespace[89,90] ident[90,94] colon[94,95] whitespace[95,96] ident[96,101] semicolon[101,102] right-parenthesis[102,103] semicolon[103,104] whitespace[104,105] right-curly-bracket[105,106] end=106
```

## parses: tree

```
Stylesheet[0,106]
  rules: QualifiedRule[0,106] block[2,106]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[14,22] name="--bar" name[14,19] value[21,22]
      value: Number[21,22] value=2 integer value[21,22]
    declarations[2]: Declaration[24,103] name="color" name[24,29] value[31,103]
      value: Function[31,103] name="if" name[31,33]
        value[0]: Function[34,49] name="style" name[34,39]
          value[0]: Ident[40,45] value="--foo"
          value[1]: Colon[45,46] value=":"
          value[2]: Whitespace[46,47] value=" "
          value[3]: Number[47,48] value=1 integer value[47,48]
        value[1]: Colon[49,50] value=":"
        value[2]: Whitespace[50,51] value=" "
        value[3]: Function[51,88] name="if" name[51,53]
          value[0]: Function[54,69] name="style" name[54,59]
            value[0]: Ident[60,65] value="--bar"
            value[1]: Colon[65,66] value=":"
            value[2]: Whitespace[66,67] value=" "
            value[3]: Number[67,68] value=2 integer value[67,68]
          value[1]: Colon[69,70] value=":"
          value[2]: Whitespace[70,71] value=" "
          value[3]: Ident[71,74] value="red"
          value[4]: Semicolon[74,75] value=";"
          value[5]: Whitespace[75,76] value=" "
          value[6]: Ident[76,80] value="else"
          value[7]: Colon[80,81] value=":"
          value[8]: Whitespace[81,82] value=" "
          value[9]: Ident[82,86] value="blue"
          value[10]: Semicolon[86,87] value=";"
        value[4]: Semicolon[88,89] value=";"
        value[5]: Whitespace[89,90] value=" "
        value[6]: Ident[90,94] value="else"
        value[7]: Colon[94,95] value=":"
        value[8]: Whitespace[95,96] value=" "
        value[9]: Ident[96,101] value="green"
        value[10]: Semicolon[101,102] value=";"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1;
  --bar: 2;
  color: if(
    style(--foo: 1): if(style(--bar: 2): red; else: blue;); else: green;
  );
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1;--bar:2;color:if(style(--foo: 1): if(style(--bar: 2): red;else: blue;);else: green;)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1; --bar: 2; color: if(style(--foo: 1): if(style(--bar: 2): red; else: blue;); else: green;); }
```
