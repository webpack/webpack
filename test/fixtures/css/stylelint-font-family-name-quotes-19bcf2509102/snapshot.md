## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,30] comma[30,31] whitespace[31,32] ident[32,38] whitespace[38,39] number[39,40]integer number[40,42]integer comma[42,43] whitespace[43,44] string[44,64|45,63] comma[64,65] whitespace[65,66] ident[66,71] whitespace[71,72] ident[72,74] comma[74,75] whitespace[75,76] string[76,84|77,83] comma[84,85] whitespace[85,86] string[86,98|87,97] semicolon[98,99] whitespace[99,100] right-curly-bracket[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules: QualifiedRule[0,101] block[2,101]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,98] name="font-family" name[4,15] value[17,98]
      value[0]: Ident[17,30] value="-apple-system"
      value[1]: Comma[30,31] value=","
      value[2]: Whitespace[31,32] value=" "
      value[3]: Ident[32,38] value="Hawaii"
      value[4]: Whitespace[38,39] value=" "
      value[5]: Number[39,40] value=5 integer value[39,40]
      value[6]: Number[40,42] value=0 integer value[40,42]
      value[7]: Comma[42,43] value=","
      value[8]: Whitespace[43,44] value=" "
      value[9]: String[44,64] value="BlinkMacSystemFont" value[45,63]
      value[10]: Comma[64,65] value=","
      value[11]: Whitespace[65,66] value=" "
      value[12]: Ident[66,71] value="Segoe"
      value[13]: Whitespace[71,72] value=" "
      value[14]: Ident[72,74] value="UI"
      value[15]: Comma[74,75] value=","
      value[16]: Whitespace[75,76] value=" "
      value[17]: String[76,84] value="Roboto" value[77,83]
      value[18]: Comma[84,85] value=","
      value[19]: Whitespace[85,86] value=" "
      value[20]: String[86,98] value="sans-serif" value[87,97]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    -apple-system,
    Hawaii 5 -0,
    "BlinkMacSystemFont",
    Segoe UI,
    "Roboto",
    "sans-serif";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:-apple-system,Hawaii 5 0,BlinkMacSystemFont,Segoe UI,Roboto,"sans-serif"}
```

## prints {"mode":"copy"}: code

```
a { font-family: -apple-system, Hawaii 5-0, 'BlinkMacSystemFont', Segoe UI, 'Roboto', 'sans-serif'; }
```
