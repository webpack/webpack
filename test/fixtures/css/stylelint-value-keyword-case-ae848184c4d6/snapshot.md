## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] ident[22,26] whitespace[26,27] ident[27,36] comma[36,37] whitespace[37,38] ident[38,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="font-family" name[4,15] value[17,48]
      value[0]: Ident[17,21] value="Gill"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,26] value="Sans"
      value[3]: Whitespace[26,27] value=" "
      value[4]: Ident[27,36] value="Extrabold"
      value[5]: Comma[36,37] value=","
      value[6]: Whitespace[37,38] value=" "
      value[7]: Ident[38,48] value="SANS-SERIF"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    Gill Sans Extrabold,
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Gill Sans Extrabold,SANS-SERIF}
```

## prints {"mode":"copy"}: code

```
a { font-family: Gill Sans Extrabold, SANS-SERIF; }
```
