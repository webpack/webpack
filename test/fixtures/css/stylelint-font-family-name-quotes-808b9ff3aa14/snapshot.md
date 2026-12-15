## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,29|18,28] comma[29,30] whitespace[30,31] ident[31,36] comma[36,37] whitespace[37,38] ident[38,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="font-family" name[4,15] value[17,48]
      value[0]: String[17,29] value="Hawaii 5-0" value[18,28]
      value[1]: Comma[29,30] value=","
      value[2]: Whitespace[30,31] value=" "
      value[3]: Ident[31,36] value="Arial"
      value[4]: Comma[36,37] value=","
      value[5]: Whitespace[37,38] value=" "
      value[6]: Ident[38,48] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Hawaii 5-0", Arial, sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"Hawaii 5-0",Arial,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Hawaii 5-0", Arial, sans-serif; }
```
