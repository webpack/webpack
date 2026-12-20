## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,23] whitespace[23,24] ident[24,30] whitespace[30,31] ident[31,42] whitespace[42,43] ident[43,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="border-color" name[4,16] value[18,47]
      value[0]: Ident[18,23] value="green"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,30] value="yellow"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Ident[31,42] value="WindowFrame"
      value[5]: Whitespace[42,43] value=" "
      value[6]: Ident[43,47] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: green yellow windowframe blue;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:green#ff0 windowframe blue}
```

## prints {"mode":"copy"}: code

```
a { border-color: green yellow WindowFrame blue; }
```
