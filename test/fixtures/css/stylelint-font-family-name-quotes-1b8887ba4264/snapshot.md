## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] comma[22,23] whitespace[23,24] string[24,31|25,30] comma[31,32] whitespace[32,33] ident[33,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="font-family" name[4,15] value[17,43]
      value[0]: Ident[17,22] value="Arial"
      value[1]: Comma[22,23] value=","
      value[2]: Whitespace[23,24] value=" "
      value[3]: String[24,31] value="Ahem!" value[25,30]
      value[4]: Comma[31,32] value=","
      value[5]: Whitespace[32,33] value=" "
      value[6]: Ident[33,43] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: Arial, "Ahem!", sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Arial,"Ahem!",sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: Arial, 'Ahem!', sans-serif; }
```
