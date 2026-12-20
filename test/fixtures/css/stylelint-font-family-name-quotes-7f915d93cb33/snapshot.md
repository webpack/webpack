## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,29|18,28] comma[29,30] whitespace[30,31] string[31,38|32,37] comma[38,39] whitespace[39,40] ident[40,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="font-family" name[4,15] value[17,47]
      value[0]: String[17,29] value="Hawaii 5-0" value[18,28]
      value[1]: Comma[29,30] value=","
      value[2]: Whitespace[30,31] value=" "
      value[3]: String[31,38] value="Arial" value[32,37]
      value[4]: Comma[38,39] value=","
      value[5]: Whitespace[39,40] value=" "
      value[6]: Ident[40,47] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Hawaii 5-0", "Arial", cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:"Hawaii 5-0",Arial,cursive}
```

## prints {"mode":"copy"}: code

```
a { font-family: 'Hawaii 5-0', "Arial", cursive; }
```
