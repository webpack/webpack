## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] ident[21,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,46] colon[46,47] whitespace[47,48] function[48,51|48,50] function[51,57|51,56] ident[57,64] colon[64,65] whitespace[65,66] ident[66,71] right-parenthesis[71,72] colon[72,73] whitespace[73,74] ident[74,78] semicolon[78,79] whitespace[79,80] ident[80,84] colon[84,85] whitespace[85,86] ident[86,91] semicolon[91,92] right-parenthesis[92,93] semicolon[93,94] whitespace[94,95] right-curly-bracket[95,96] end=96
```

## parses: tree

```
Stylesheet[0,96]
  rules[0]: AtRule[0,20] name="property" name[1,9] block[18,20]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,17] value="--state"
    prelude[2]: Whitespace[17,18] value=" "
  rules[1]: QualifiedRule[21,96] block[28,96]
    prelude[0]: Ident[21,27] value="button"
    prelude[1]: Whitespace[27,28] value=" "
    declarations: Declaration[30,93] name="background-color" name[30,46] value[48,93]
      value: Function[48,93] name="if" name[48,50]
        value[0]: Function[51,72] name="style" name[51,56]
          value[0]: Ident[57,64] value="--state"
          value[1]: Colon[64,65] value=":"
          value[2]: Whitespace[65,66] value=" "
          value[3]: Ident[66,71] value="hover"
        value[1]: Colon[72,73] value=":"
        value[2]: Whitespace[73,74] value=" "
        value[3]: Ident[74,78] value="gray"
        value[4]: Semicolon[78,79] value=";"
        value[5]: Whitespace[79,80] value=" "
        value[6]: Ident[80,84] value="else"
        value[7]: Colon[84,85] value=":"
        value[8]: Whitespace[85,86] value=" "
        value[9]: Ident[86,91] value="white"
        value[10]: Semicolon[91,92] value=";"
```

## prints {"mode":"beautify"}: code

```
@property --state {
}
button {
  background-color: if(style(--state: hover): gray; else: white;);
}

```

## prints {"mode":"minify"}: code

```
@property --state{}button{background-color:if(style(--state: hover): gray;else: white;)}
```

## prints {"mode":"copy"}: code

```
@property --state {} button { background-color: if(style(--state: hover): gray; else: white;); }
```
