## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] comma[22,23] whitespace[23,24] string[24,41|25,40] comma[41,42] whitespace[42,43] ident[43,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="font-family" name[4,15] value[17,48]
      value[0]: Ident[17,22] value="Times"
      value[1]: Comma[22,23] value=","
      value[2]: Whitespace[23,24] value=" "
      value[3]: String[24,41] value="Times New Roman" value[25,40]
      value[4]: Comma[41,42] value=","
      value[5]: Whitespace[42,43] value=" "
      value[6]: Ident[43,48] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: Times, "Times New Roman", serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Times,Times New Roman,serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: Times, "Times New Roman", serif; }
```
