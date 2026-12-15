## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] number[17,23]number whitespace[23,24] number[24,30]number whitespace[30,31] number[31,37]number right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="color" name[4,9] value[11,38]
      value: Function[11,38] name="oklch" name[11,16]
        value[0]: Number[17,23] value=0.1234 value[17,23]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Number[24,30] value=0.1234 value[24,30]
        value[3]: Whitespace[30,31] value=" "
        value[4]: Number[31,37] value=0.1234 value[31,37]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.1234 0.1234 0.1234);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.1234 .1234 .1234)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(0.1234 0.1234 0.1234); }
```
