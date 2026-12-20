## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,24|18,23] comma[24,25] whitespace[25,26] string[26,41|27,40] comma[41,42] whitespace[42,43] ident[43,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="font-family" name[4,15] value[17,48]
      value[0]: String[17,24] value="Arial" value[18,23]
      value[1]: Comma[24,25] value=","
      value[2]: Whitespace[25,26] value=" "
      value[3]: String[26,41] value="Lucida Grande" value[27,40]
      value[4]: Comma[41,42] value=","
      value[5]: Whitespace[42,43] value=" "
      value[6]: Ident[43,48] value="Arial"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Arial", "Lucida Grande", Arial;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Arial,Lucida Grande,Arial}
```

## prints {"mode":"copy"}: code

```
a { font-family: 'Arial', "Lucida Grande", Arial; }
```
