## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,32] comma[32,33] ident[33,41] colon[41,42] colon[42,43] ident[43,68] left-curly-bracket[68,69] ident[69,74] colon[74,75] ident[75,78] right-curly-bracket[78,79] ident[79,84] colon[84,85] colon[85,86] ident[86,97] comma[97,98] ident[98,106] colon[106,107] colon[107,108] ident[108,119] left-curly-bracket[119,120] ident[120,125] colon[125,126] ident[126,129] right-curly-bracket[129,130] end=130
```

## parses: tree

```
Stylesheet[0,130]
  rules[0]: QualifiedRule[0,79] block[68,79]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,32] value="-webkit-input-placeholder"
    prelude[4]: Comma[32,33] value=","
    prelude[5]: Ident[33,41] value="textarea"
    prelude[6]: Colon[41,42] value=":"
    prelude[7]: Colon[42,43] value=":"
    prelude[8]: Ident[43,68] value="-webkit-input-placeholder"
    declarations: Declaration[69,78] name="color" name[69,74] value[75,78]
      value: Ident[75,78] value="red"
  rules[1]: QualifiedRule[79,130] block[119,130]
    prelude[0]: Ident[79,84] value="input"
    prelude[1]: Colon[84,85] value=":"
    prelude[2]: Colon[85,86] value=":"
    prelude[3]: Ident[86,97] value="placeholder"
    prelude[4]: Comma[97,98] value=","
    prelude[5]: Ident[98,106] value="textarea"
    prelude[6]: Colon[106,107] value=":"
    prelude[7]: Colon[107,108] value=":"
    prelude[8]: Ident[108,119] value="placeholder"
    declarations: Declaration[120,129] name="color" name[120,125] value[126,129]
      value: Ident[126,129] value="red"
```

## prints {"mode":"beautify"}: code

```
input::-webkit-input-placeholder,
textarea::-webkit-input-placeholder {
  color: red;
}
input::placeholder,
textarea::placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
input::-webkit-input-placeholder,textarea::-webkit-input-placeholder{color:red}input::placeholder,textarea::placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
input::placeholder,textarea::placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
input::-webkit-input-placeholder,textarea::-webkit-input-placeholder{color:red}input::placeholder,textarea::placeholder{color:red}
```
