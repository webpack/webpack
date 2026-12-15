## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,22] comma[22,23] whitespace[23,24] ident[24,28] delim[28,29] comma[29,30] whitespace[30,31] ident[31,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="font-family" name[4,15] value[17,41]
      value[0]: Ident[17,22] value="Arial"
      value[1]: Comma[22,23] value=","
      value[2]: Whitespace[23,24] value=" "
      value[3]: Ident[24,28] value="Ahem"
      value[4]: Delim[28,29] value="!"
      value[5]: Comma[29,30] value=","
      value[6]: Whitespace[30,31] value=" "
      value[7]: Ident[31,41] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: Arial, Ahem!, sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Arial,Ahem!,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: Arial, Ahem!, sans-serif; }
```
