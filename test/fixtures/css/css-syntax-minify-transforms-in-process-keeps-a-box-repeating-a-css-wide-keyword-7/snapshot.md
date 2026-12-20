## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,23] whitespace[23,24] ident[24,31] delim[31,32] ident[32,39] whitespace[39,40] ident[40,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="border-radius" name[2,15] value[16,47]
      value[0]: Ident[16,23] value="inherit"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,31] value="inherit"
      value[3]: Delim[31,32] value="/"
      value[4]: Ident[32,39] value="inherit"
      value[5]: Whitespace[39,40] value=" "
      value[6]: Ident[40,47] value="inherit"
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: inherit inherit/inherit inherit;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:inherit inherit/inherit inherit}
```

## prints {"mode":"copy"}: code

```
a{border-radius:inherit inherit/inherit inherit}
```
