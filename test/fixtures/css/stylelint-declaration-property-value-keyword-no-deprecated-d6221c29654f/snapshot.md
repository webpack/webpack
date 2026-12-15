## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,21] whitespace[21,22] ident[22,41] whitespace[41,42] ident[42,46] whitespace[46,47] ident[47,48] whitespace[48,49] ident[49,50] whitespace[50,51] ident[51,52] whitespace[52,53] delim[53,54] whitespace[54,55] number[55,58]number right-parenthesis[58,59] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[2,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,59] name="color" name[4,9] value[11,59]
      value: Function[11,59] name="CoLoR" name[11,16]
        value[0]: Ident[17,21] value="from"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,41] value="InactiveCaptionText"
        value[3]: Whitespace[41,42] value=" "
        value[4]: Ident[42,46] value="srgb"
        value[5]: Whitespace[46,47] value=" "
        value[6]: Ident[47,48] value="r"
        value[7]: Whitespace[48,49] value=" "
        value[8]: Ident[49,50] value="g"
        value[9]: Whitespace[50,51] value=" "
        value[10]: Ident[51,52] value="b"
        value[11]: Whitespace[52,53] value=" "
        value[12]: Delim[53,54] value="/"
        value[13]: Whitespace[54,55] value=" "
        value[14]: Number[55,58] value=0.5 value[55,58]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(from inactivecaptiontext srgb r g b / 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(from InactiveCaptionText srgb r g b / .5)}
```

## prints {"mode":"copy"}: code

```
a { color: CoLoR(from InactiveCaptionText srgb r g b / 0.5); }
```
