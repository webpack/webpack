## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,21] colon[21,22] whitespace[22,23] ident[23,26] semicolon[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] function[35,38|35,37] function[38,44|38,43] ident[44,49] colon[49,50] whitespace[50,51] number[51,52]integer right-parenthesis[52,53] colon[53,54] whitespace[54,55] function[55,59|55,58] ident[59,66] right-parenthesis[66,67] semicolon[67,68] whitespace[68,69] ident[69,73] colon[73,74] whitespace[74,75] ident[75,80] semicolon[80,81] right-parenthesis[81,82] semicolon[82,83] whitespace[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules: QualifiedRule[0,85] block[2,85]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[14,26] name="--color" name[14,21] value[23,26]
      value: Ident[23,26] value="red"
    declarations[2]: Declaration[28,82] name="color" name[28,33] value[35,82]
      value: Function[35,82] name="if" name[35,37]
        value[0]: Function[38,53] name="style" name[38,43]
          value[0]: Ident[44,49] value="--foo"
          value[1]: Colon[49,50] value=":"
          value[2]: Whitespace[50,51] value=" "
          value[3]: Number[51,52] value=1 integer value[51,52]
        value[1]: Colon[53,54] value=":"
        value[2]: Whitespace[54,55] value=" "
        value[3]: Function[55,67] name="var" name[55,58]
          value: Ident[59,66] value="--color"
        value[4]: Semicolon[67,68] value=";"
        value[5]: Whitespace[68,69] value=" "
        value[6]: Ident[69,73] value="else"
        value[7]: Colon[73,74] value=":"
        value[8]: Whitespace[74,75] value=" "
        value[9]: Ident[75,80] value="green"
        value[10]: Semicolon[80,81] value=";"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1;
  --color: red;
  color: if(style(--foo: 1): var(--color); else: green;);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1;--color:red;color:if(style(--foo: 1): var(--color);else: green;)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1; --color: red; color: if(style(--foo: 1): var(--color); else: green;); }
```
