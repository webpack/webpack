## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,23] whitespace[23,24] ident[24,30] comma[30,31] whitespace[31,32] string[32,39|33,38] comma[39,40] whitespace[40,41] ident[41,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[2,54]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="font-family" name[4,15] value[17,51]
      value[0]: Ident[17,23] value="Lucida"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,30] value="Grande"
      value[3]: Comma[30,31] value=","
      value[4]: Whitespace[31,32] value=" "
      value[5]: String[32,39] value="Arial" value[33,38]
      value[6]: Comma[39,40] value=","
      value[7]: Whitespace[40,41] value=" "
      value[8]: Ident[41,51] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    Lucida Grande,
    "Arial",
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Lucida Grande,Arial,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: Lucida Grande, "Arial", sans-serif; }
```
