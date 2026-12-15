## tokenizes: tokens

```
colon[0,1] ident[1,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] colon[31,32] ident[32,42] comma[42,43] ident[43,48] colon[48,49] colon[49,50] ident[50,61] left-curly-bracket[61,62] ident[62,67] colon[67,68] ident[68,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: QualifiedRule[0,31] block[20,31]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,20] value="-webkit-full-screen"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
  rules[1]: QualifiedRule[31,72] block[61,72]
    prelude[0]: Colon[31,32] value=":"
    prelude[1]: Ident[32,42] value="fullscreen"
    prelude[2]: Comma[42,43] value=","
    prelude[3]: Ident[43,48] value="input"
    prelude[4]: Colon[48,49] value=":"
    prelude[5]: Colon[49,50] value=":"
    prelude[6]: Ident[50,61] value="placeholder"
    declarations: Declaration[62,71] name="color" name[62,67] value[68,71]
      value: Ident[68,71] value="red"
```

## prints {"mode":"beautify"}: code

```
:-webkit-full-screen {
  color: red;
}
:fullscreen,
input::placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-webkit-full-screen{color:red}:fullscreen,input::placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
:-webkit-full-screen{color:red}:fullscreen,input::placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
:-webkit-full-screen{color:red}:fullscreen,input::placeholder{color:red}
```
