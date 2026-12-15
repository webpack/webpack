## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,23] whitespace[23,24] ident[24,30] comma[30,31] whitespace[31,32] ident[32,37] comma[37,38] whitespace[38,39] string[39,51|40,50] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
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
      value[5]: Ident[32,37] value="Arial"
      value[6]: Comma[37,38] value=","
      value[7]: Whitespace[38,39] value=" "
      value[8]: String[39,51] value="sans-serif" value[40,50]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    Lucida Grande,
    Arial,
    "sans-serif";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Lucida Grande,Arial,"sans-serif"}
```

## prints {"mode":"copy"}: code

```
a { font-family: Lucida Grande, Arial, "sans-serif"; }
```
