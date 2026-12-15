## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,15] colon[15,16] whitespace[16,17] ident[17,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] ident[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] function[36,39|36,38] function[39,45|39,44] ident[45,52] colon[52,53] whitespace[53,54] ident[54,59] right-parenthesis[59,60] colon[60,61] whitespace[61,62] ident[62,67] semicolon[67,68] whitespace[68,69] ident[69,73] colon[73,74] whitespace[74,75] ident[75,80] semicolon[80,81] right-parenthesis[81,82] semicolon[82,83] whitespace[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules[0]: QualifiedRule[0,24] block[6,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,21] name="--theme" name[8,15] value[17,21]
      value: Ident[17,21] value="dark"
  rules[1]: QualifiedRule[25,85] block[27,85]
    prelude[0]: Ident[25,26] value="a"
    prelude[1]: Whitespace[26,27] value=" "
    declarations: Declaration[29,82] name="color" name[29,34] value[36,82]
      value: Function[36,82] name="if" name[36,38]
        value[0]: Function[39,60] name="style" name[39,44]
          value[0]: Ident[45,52] value="--theme"
          value[1]: Colon[52,53] value=":"
          value[2]: Whitespace[53,54] value=" "
          value[3]: Ident[54,59] value="light"
        value[1]: Colon[60,61] value=":"
        value[2]: Whitespace[61,62] value=" "
        value[3]: Ident[62,67] value="black"
        value[4]: Semicolon[67,68] value=";"
        value[5]: Whitespace[68,69] value=" "
        value[6]: Ident[69,73] value="else"
        value[7]: Colon[73,74] value=":"
        value[8]: Whitespace[74,75] value=" "
        value[9]: Ident[75,80] value="white"
        value[10]: Semicolon[80,81] value=";"
```

## prints {"mode":"beautify"}: code

```
:root {
  --theme: dark;
}
a {
  color: if(style(--theme: light): black; else: white;);
}

```

## prints {"mode":"minify"}: code

```
:root{--theme:dark}a{color:if(style(--theme: light): black;else: white;)}
```

## prints {"mode":"copy"}: code

```
:root { --theme: dark; } a { color: if(style(--theme: light): black; else: white;); }
```
