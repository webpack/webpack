## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] string[14,29|15,28] comma[29,30] whitespace[30,31] ident[31,36] comma[36,37] whitespace[37,38] ident[38,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="font" name[4,8] value[10,48]
      value[0]: Dimension[10,13] name="em" value=1 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: String[14,29] value="Lucida Grande" value[15,28]
      value[3]: Comma[29,30] value=","
      value[4]: Whitespace[30,31] value=" "
      value[5]: Ident[31,36] value="Arial"
      value[6]: Comma[36,37] value=","
      value[7]: Whitespace[37,38] value=" "
      value[8]: Ident[38,48] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    1em "Lucida Grande",
    Arial,
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:1em Lucida Grande,Arial,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font: 1em "Lucida Grande", Arial, sans-serif; }
```
