## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] number[21,22]integer semicolon[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] function[31,34|31,33] function[34,40|34,39] ident[40,45] colon[45,46] whitespace[46,47] ident[47,52] right-parenthesis[52,53] colon[53,54] whitespace[54,55] ident[55,58] semicolon[58,59] whitespace[59,60] ident[60,64] colon[64,65] whitespace[65,66] ident[66,71] semicolon[71,72] right-parenthesis[72,73] semicolon[73,74] whitespace[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[2,76]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[14,22] name="--bar" name[14,19] value[21,22]
      value: Number[21,22] value=2 integer value[21,22]
    declarations[2]: Declaration[24,73] name="color" name[24,29] value[31,73]
      value: Function[31,73] name="if" name[31,33]
        value[0]: Function[34,53] name="style" name[34,39]
          value[0]: Ident[40,45] value="--foo"
          value[1]: Colon[45,46] value=":"
          value[2]: Whitespace[46,47] value=" "
          value[3]: Ident[47,52] value="--bar"
        value[1]: Colon[53,54] value=":"
        value[2]: Whitespace[54,55] value=" "
        value[3]: Ident[55,58] value="red"
        value[4]: Semicolon[58,59] value=";"
        value[5]: Whitespace[59,60] value=" "
        value[6]: Ident[60,64] value="else"
        value[7]: Colon[64,65] value=":"
        value[8]: Whitespace[65,66] value=" "
        value[9]: Ident[66,71] value="green"
        value[10]: Semicolon[71,72] value=";"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1;
  --bar: 2;
  color: if(style(--foo: --bar): red; else: green;);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1;--bar:2;color:if(style(--foo: --bar): red;else: green;)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1; --bar: 2; color: if(style(--foo: --bar): red; else: green;); }
```
