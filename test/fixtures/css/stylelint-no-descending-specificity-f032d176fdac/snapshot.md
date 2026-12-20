## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,11] colon[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,20] colon[20,21] whitespace[21,22] ident[22,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[6,31]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,28] name="foo" name[8,11] value[13,28]
      value: SimpleBlock[13,28] value="{"
        value[0]: Whitespace[14,15] value=" "
        value[1]: Ident[15,20] value="color"
        value[2]: Colon[20,21] value=":"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Ident[22,25] value="red"
        value[5]: Semicolon[25,26] value=";"
        value[6]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
:root {
  foo: {
    color: red;
  };
}

```

## prints {"mode":"minify"}: code

```
:root{foo:{color: red;}}
```

## prints {"mode":"copy"}: code

```
:root { foo: { color: red; }; }
```
