## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer delim[13,14] number[14,17]number whitespace[17,18] string[18,38|19,37] comma[38,39] whitespace[39,40] ident[40,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="font" name[4,8] value[10,47]
      value[0]: Dimension[10,13] name="em" value=1 integer name[11,13] value[10,11]
      value[1]: Delim[13,14] value="/"
      value[2]: Number[14,17] value=1.5 value[14,17]
      value[3]: Whitespace[17,18] value=" "
      value[4]: String[18,38] value="Whatever Fanciness" value[19,37]
      value[5]: Comma[38,39] value=","
      value[6]: Whitespace[39,40] value=" "
      value[7]: Ident[40,47] value="cursive"
```

## prints {"mode":"beautify"}: code

```
b {
  font:
    1em/1.5 "Whatever Fanciness",
    cursive;
}

```

## prints {"mode":"minify"}: code

```
b{font:1em/1.5 Whatever Fanciness,cursive}
```

## prints {"mode":"copy"}: code

```
b { font: 1em/1.5 "Whatever Fanciness", cursive; }
```
