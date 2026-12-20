## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] number[21,22]integer semicolon[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] function[31,34|31,33] function[34,40|34,39] ident[40,45] colon[45,46] whitespace[46,47] function[47,51|47,50] ident[51,56] right-parenthesis[56,57] right-parenthesis[57,58] colon[58,59] whitespace[59,60] ident[60,63] semicolon[63,64] whitespace[64,65] ident[65,69] colon[69,70] whitespace[70,71] ident[71,76] semicolon[76,77] right-parenthesis[77,78] semicolon[78,79] whitespace[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[0,81] block[2,81]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[14,22] name="--bar" name[14,19] value[21,22]
      value: Number[21,22] value=2 integer value[21,22]
    declarations[2]: Declaration[24,78] name="color" name[24,29] value[31,78]
      value: Function[31,78] name="if" name[31,33]
        value[0]: Function[34,58] name="style" name[34,39]
          value[0]: Ident[40,45] value="--foo"
          value[1]: Colon[45,46] value=":"
          value[2]: Whitespace[46,47] value=" "
          value[3]: Function[47,57] name="var" name[47,50]
            value: Ident[51,56] value="--bar"
        value[1]: Colon[58,59] value=":"
        value[2]: Whitespace[59,60] value=" "
        value[3]: Ident[60,63] value="red"
        value[4]: Semicolon[63,64] value=";"
        value[5]: Whitespace[64,65] value=" "
        value[6]: Ident[65,69] value="else"
        value[7]: Colon[69,70] value=":"
        value[8]: Whitespace[70,71] value=" "
        value[9]: Ident[71,76] value="green"
        value[10]: Semicolon[76,77] value=";"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1;
  --bar: 2;
  color: if(style(--foo: var(--bar)): red; else: green;);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1;--bar:2;color:if(style(--foo: var(--bar)): red;else: green;)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1; --bar: 2; color: if(style(--foo: var(--bar)): red; else: green;); }
```
