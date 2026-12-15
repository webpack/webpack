## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,32] colon[32,33] whitespace[33,34] ident[34,39] semicolon[39,40] whitespace[40,41] ident[41,48] colon[48,49] whitespace[49,50] url[50,69|54,68] semicolon[69,70] whitespace[70,71] ident[71,77] colon[77,78] whitespace[78,79] string[79,82|80,81] semicolon[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules: AtRule[0,84] name="counter-style" name[1,14] block[24,84]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,23] value="win-list"
    prelude[2]: Whitespace[23,24] value=" "
    declarations[0]: Declaration[26,39] name="system" name[26,32] value[34,39]
      value: Ident[34,39] value="fixed"
    declarations[1]: Declaration[41,69] name="symbols" name[41,48] value[50,69]
      value: Url[50,69] value="gold-medal.svg" value[54,68]
    declarations[2]: Declaration[71,82] name="suffix" name[71,77] value[79,82]
      value: String[79,82] value=" " value[80,81]
```

## prints {"mode":"beautify"}: code

```
@counter-style win-list {
  system: fixed;
  symbols: url(gold-medal.svg);
  suffix: " ";
}

```

## prints {"mode":"minify"}: code

```
@counter-style win-list{system:fixed;symbols:url(gold-medal.svg);suffix:" "}
```

## prints {"mode":"copy"}: code

```
@counter-style win-list { system: fixed; symbols: url(gold-medal.svg); suffix: ' ';}
```
