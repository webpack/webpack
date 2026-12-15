## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] string[14,29|15,28] comma[29,30] whitespace[30,31] string[31,38|32,37] comma[38,39] whitespace[39,40] string[40,52|41,51] comma[52,53] whitespace[53,54] ident[54,64] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,64] name="font" name[4,8] value[10,64]
      value[0]: Dimension[10,13] name="em" value=1 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: String[14,29] value="Lucida Grande" value[15,28]
      value[3]: Comma[29,30] value=","
      value[4]: Whitespace[30,31] value=" "
      value[5]: String[31,38] value="Arial" value[32,37]
      value[6]: Comma[38,39] value=","
      value[7]: Whitespace[39,40] value=" "
      value[8]: String[40,52] value="sans-serif" value[41,51]
      value[9]: Comma[52,53] value=","
      value[10]: Whitespace[53,54] value=" "
      value[11]: Ident[54,64] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    1em "Lucida Grande",
    "Arial",
    "sans-serif",
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:1em Lucida Grande,Arial,"sans-serif",sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font: 1em "Lucida Grande", 'Arial', "sans-serif", sans-serif; }
```
