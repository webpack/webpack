## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,28|18,27] comma[28,29] whitespace[29,30] ident[30,35] comma[35,36] whitespace[36,37] ident[37,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="font-family" name[4,15] value[17,47]
      value[0]: String[17,28] value="Red/Black" value[18,27]
      value[1]: Comma[28,29] value=","
      value[2]: Whitespace[29,30] value=" "
      value[3]: Ident[30,35] value="Arial"
      value[4]: Comma[35,36] value=","
      value[5]: Whitespace[36,37] value=" "
      value[6]: Ident[37,47] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Red/Black", Arial, sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"Red/Black",Arial,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: 'Red/Black', Arial, sans-serif; }
```
