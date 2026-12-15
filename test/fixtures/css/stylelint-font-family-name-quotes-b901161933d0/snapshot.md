## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,28|18,27] comma[28,29] whitespace[29,30] ident[30,43] comma[43,44] whitespace[44,45] ident[45,63] comma[63,64] whitespace[64,65] string[65,75|66,74] comma[75,76] whitespace[76,77] string[77,85|78,84] comma[85,86] whitespace[86,87] ident[87,97] semicolon[97,98] whitespace[98,99] right-curly-bracket[99,100] end=100
```

## parses: tree

```
Stylesheet[0,100]
  rules: QualifiedRule[0,100] block[2,100]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,97] name="font-family" name[4,15] value[17,97]
      value[0]: String[17,28] value="system-ui" value[18,27]
      value[1]: Comma[28,29] value=","
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,43] value="-apple-system"
      value[4]: Comma[43,44] value=","
      value[5]: Whitespace[44,45] value=" "
      value[6]: Ident[45,63] value="BlinkMacSystemFont"
      value[7]: Comma[63,64] value=","
      value[8]: Whitespace[64,65] value=" "
      value[9]: String[65,75] value="Segoe UI" value[66,74]
      value[10]: Comma[75,76] value=","
      value[11]: Whitespace[76,77] value=" "
      value[12]: String[77,85] value="Roboto" value[78,84]
      value[13]: Comma[85,86] value=","
      value[14]: Whitespace[86,87] value=" "
      value[15]: Ident[87,97] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    "system-ui", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"system-ui",-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: 'system-ui', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; }
```
