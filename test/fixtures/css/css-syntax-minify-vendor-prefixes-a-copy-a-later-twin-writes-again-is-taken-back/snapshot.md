## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] ident[23,24] colon[24,25] ident[25,44] left-curly-bracket[44,45] ident[45,50] colon[50,51] ident[51,54] right-curly-bracket[54,55] whitespace[55,56] ident[56,57] colon[57,58] ident[58,68] left-curly-bracket[68,69] ident[69,74] colon[74,75] ident[75,78] right-curly-bracket[78,79] ident[79,80] colon[80,81] ident[81,100] left-curly-bracket[100,101] ident[101,106] colon[106,107] ident[107,111] right-curly-bracket[111,112] whitespace[112,113] ident[113,114] colon[114,115] ident[115,125] left-curly-bracket[125,126] ident[126,138] colon[138,139] ident[139,144] whitespace[144,145] ident[145,149] right-curly-bracket[149,150] ident[150,151] colon[151,152] ident[152,171] left-curly-bracket[171,172] ident[172,184] colon[184,185] ident[185,190] whitespace[190,191] ident[191,195] right-curly-bracket[195,196] ident[196,197] left-curly-bracket[197,198] ident[198,203] colon[203,204] function[204,215|204,214] ident[215,218] comma[218,219] ident[219,223] right-parenthesis[223,224] right-curly-bracket[224,225] whitespace[225,226] end=226
```

## parses: tree

```
Stylesheet[0,226]
  rules[0]: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="fullscreen"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
  rules[1]: QualifiedRule[23,55] block[44,55]
    prelude[0]: Ident[23,24] value="a"
    prelude[1]: Colon[24,25] value=":"
    prelude[2]: Ident[25,44] value="-webkit-full-screen"
    declarations: Declaration[45,54] name="color" name[45,50] value[51,54]
      value: Ident[51,54] value="red"
  rules[2]: QualifiedRule[56,79] block[68,79]
    prelude[0]: Ident[56,57] value="b"
    prelude[1]: Colon[57,58] value=":"
    prelude[2]: Ident[58,68] value="fullscreen"
    declarations: Declaration[69,78] name="color" name[69,74] value[75,78]
      value: Ident[75,78] value="red"
  rules[3]: QualifiedRule[79,112] block[100,112]
    prelude[0]: Ident[79,80] value="b"
    prelude[1]: Colon[80,81] value=":"
    prelude[2]: Ident[81,100] value="-webkit-full-screen"
    declarations: Declaration[101,111] name="color" name[101,106] value[107,111]
      value: Ident[107,111] value="blue"
  rules[4]: QualifiedRule[113,150] block[125,150]
    prelude[0]: Ident[113,114] value="c"
    prelude[1]: Colon[114,115] value=":"
    prelude[2]: Ident[115,125] value="fullscreen"
    declarations: Declaration[126,149] name="color-scheme" name[126,138] value[139,149]
      value[0]: Ident[139,144] value="light"
      value[1]: Whitespace[144,145] value=" "
      value[2]: Ident[145,149] value="dark"
  rules[5]: QualifiedRule[150,196] block[171,196]
    prelude[0]: Ident[150,151] value="c"
    prelude[1]: Colon[151,152] value=":"
    prelude[2]: Ident[152,171] value="-webkit-full-screen"
    declarations: Declaration[172,195] name="color-scheme" name[172,184] value[185,195]
      value[0]: Ident[185,190] value="light"
      value[1]: Whitespace[190,191] value=" "
      value[2]: Ident[191,195] value="dark"
  rules[6]: QualifiedRule[196,225] block[197,225]
    prelude: Ident[196,197] value="d"
    declarations: Declaration[198,224] name="color" name[198,203] value[204,224]
      value: Function[204,224] name="light-dark" name[204,214]
        value[0]: Ident[215,218] value="red"
        value[1]: Comma[218,219] value=","
        value[2]: Ident[219,223] value="blue"
```

## prints {"mode":"beautify"}: code

```
a:fullscreen {
  color: red;
}
a:-webkit-full-screen {
  color: red;
}
b:fullscreen {
  color: red;
}
b:-webkit-full-screen {
  color: blue;
}
c:fullscreen {
  color-scheme: light dark;
}
c:-webkit-full-screen {
  color-scheme: light dark;
}
d {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a:fullscreen{color:red}a:-webkit-full-screen{color:red}b:fullscreen{color:red}b:-webkit-full-screen{color:blue}c:fullscreen{color-scheme:light dark}c:-webkit-full-screen{color-scheme:light dark}d{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a:fullscreen{color:red}a:-webkit-full-screen{color:red}b:fullscreen{color:red}b:-webkit-full-screen{color:blue}c:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){c:fullscreen{--webpack-light:;--webpack-dark:initial}}c:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){c:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}}d{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a:fullscreen{color:red}a:-webkit-full-screen{color:red}
b:fullscreen{color:red}b:-webkit-full-screen{color:blue}
c:fullscreen{color-scheme:light dark}c:-webkit-full-screen{color-scheme:light dark}d{color:light-dark(red,blue)}

```
