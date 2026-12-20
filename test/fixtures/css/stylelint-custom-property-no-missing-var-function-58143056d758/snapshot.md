## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,21] colon[21,22] whitespace[22,23] ident[23,26] semicolon[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] function[35,38|35,37] function[38,44|38,43] ident[44,49] colon[49,50] whitespace[50,51] number[51,52]integer right-parenthesis[52,53] colon[53,54] whitespace[54,55] ident[55,62] semicolon[62,63] whitespace[63,64] ident[64,68] colon[68,69] whitespace[69,70] ident[70,75] semicolon[75,76] right-parenthesis[76,77] semicolon[77,78] whitespace[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: QualifiedRule[0,80] block[2,80]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[14,26] name="--color" name[14,21] value[23,26]
      value: Ident[23,26] value="red"
    declarations[2]: Declaration[28,77] name="color" name[28,33] value[35,77]
      value: Function[35,77] name="if" name[35,37]
        value[0]: Function[38,53] name="style" name[38,43]
          value[0]: Ident[44,49] value="--foo"
          value[1]: Colon[49,50] value=":"
          value[2]: Whitespace[50,51] value=" "
          value[3]: Number[51,52] value=1 integer value[51,52]
        value[1]: Colon[53,54] value=":"
        value[2]: Whitespace[54,55] value=" "
        value[3]: Ident[55,62] value="--color"
        value[4]: Semicolon[62,63] value=";"
        value[5]: Whitespace[63,64] value=" "
        value[6]: Ident[64,68] value="else"
        value[7]: Colon[68,69] value=":"
        value[8]: Whitespace[69,70] value=" "
        value[9]: Ident[70,75] value="green"
        value[10]: Semicolon[75,76] value=";"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1;
  --color: red;
  color: if(style(--foo: 1): --color; else: green;);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1;--color:red;color:if(style(--foo: 1): --color;else: green;)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1; --color: red; color: if(style(--foo: 1): --color; else: green;); }
```
