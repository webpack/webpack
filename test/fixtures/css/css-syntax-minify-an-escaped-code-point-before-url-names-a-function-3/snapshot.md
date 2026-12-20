## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] ident[5,11] colon[11,12] function[12,21|12,20] ident[21,22] whitespace[22,23] string[23,26|24,25] whitespace[26,27] string[27,60|28,59] whitespace[60,61] right-parenthesis[61,62] right-curly-bracket[62,63] delim[63,64] ident[64,67] left-curly-bracket[67,68] ident[68,71] colon[71,72] number[72,73]integer right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules[0]: QualifiedRule[0,63] block[4,63]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="tip"
    declarations: Declaration[5,62] name="margin" name[5,11] value[12,62]
      value: Function[12,62] name="a\"url" name[12,20]
        value[0]: Ident[21,22] value="x"
        value[1]: Whitespace[22,23] value=" "
        value[2]: String[23,26] value=")" value[24,25]
        value[3]: Whitespace[26,27] value=" "
        value[4]: String[27,60] value=";color:red}body{display:none;x:" value[28,59]
        value[5]: Whitespace[60,61] value=" "
  rules[1]: QualifiedRule[63,74] block[67,74]
    prelude[0]: Delim[63,64] value="."
    prelude[1]: Ident[64,67] value="tip"
    declarations: Declaration[68,73] name="top" name[68,71] value[72,73]
      value: Number[72,73] value=0 integer value[72,73]
```

## prints {"mode":"beautify"}: code

```
.tip {
  margin: a\22 url(x ")" ";color:red}body{display:none;x:");
}
.tip {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.tip{margin:a\"url(x ")" ";color:red}body{display:none;x:");top:0}
```

## prints {"mode":"copy"}: code

```
.tip{margin:a\22 url(x ")" ";color:red}body{display:none;x:" )}.tip{top:0}
```
