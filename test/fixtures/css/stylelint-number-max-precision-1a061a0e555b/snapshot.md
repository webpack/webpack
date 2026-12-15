## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] number[17,24]number whitespace[24,25] number[25,31]number whitespace[31,32] number[32,38]number right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="color" name[4,9] value[11,39]
      value: Function[11,39] name="oklch" name[11,16]
        value[0]: Number[17,24] value=0.12345 value[17,24]
        value[1]: Whitespace[24,25] value=" "
        value[2]: Number[25,31] value=0.1234 value[25,31]
        value[3]: Whitespace[31,32] value=" "
        value[4]: Number[32,38] value=0.1234 value[32,38]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.12345 0.1234 0.1234);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.12345 .1234 .1234)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(0.12345 0.1234 0.1234); }
```
