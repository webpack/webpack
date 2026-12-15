## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer delim[14,15] dimension[15,19|15,17|17,19]integer whitespace[19,20] string[20,26|21,25] comma[26,27] whitespace[27,28] string[28,34|29,33] comma[34,35] whitespace[35,36] string[36,42|37,41] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="font" name[4,8] value[10,42]
      value[0]: Dimension[10,14] name="pt" value=12 integer name[12,14] value[10,12]
      value[1]: Delim[14,15] value="/"
      value[2]: Dimension[15,19] name="pt" value=10 integer name[17,19] value[15,17]
      value[3]: Whitespace[19,20] value=" "
      value[4]: String[20,26] value="Font" value[21,25]
      value[5]: Comma[26,27] value=","
      value[6]: Whitespace[27,28] value=" "
      value[7]: String[28,34] value="Font" value[29,33]
      value[8]: Comma[34,35] value=","
      value[9]: Whitespace[35,36] value=" "
      value[10]: String[36,42] value="Font" value[37,41]
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    12pt/10pt "Font",
    "Font",
    "Font";
}

```

## prints {"mode":"minify"}: code

```
a{font:12pt/10pt Font,Font,Font}
```

## prints {"mode":"copy"}: code

```
a { font: 12pt/10pt 'Font', 'Font', 'Font'; }
```
