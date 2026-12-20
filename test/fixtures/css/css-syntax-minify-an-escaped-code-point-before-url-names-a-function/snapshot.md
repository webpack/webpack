## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] ident[5,11] colon[11,12] function[12,19|12,18] ident[19,20] whitespace[20,21] string[21,24|22,23] whitespace[24,25] string[25,58|26,57] whitespace[58,59] right-parenthesis[59,60] right-curly-bracket[60,61] delim[61,62] ident[62,65] left-curly-bracket[65,66] ident[66,69] colon[69,70] number[70,71]integer right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: QualifiedRule[0,61] block[4,61]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="tip"
    declarations: Declaration[5,60] name="margin" name[5,11] value[12,60]
      value: Function[12,60] name="a\"url" name[12,18]
        value[0]: Ident[19,20] value="x"
        value[1]: Whitespace[20,21] value=" "
        value[2]: String[21,24] value=")" value[22,23]
        value[3]: Whitespace[24,25] value=" "
        value[4]: String[25,58] value=";color:red}body{display:none;x:" value[26,57]
        value[5]: Whitespace[58,59] value=" "
  rules[1]: QualifiedRule[61,72] block[65,72]
    prelude[0]: Delim[61,62] value="."
    prelude[1]: Ident[62,65] value="tip"
    declarations: Declaration[66,71] name="top" name[66,69] value[70,71]
      value: Number[70,71] value=0 integer value[70,71]
```

## prints {"mode":"beautify"}: code

```
.tip {
  margin: a\"url(x ")" ";color:red}body{display:none;x:");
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
.tip{margin:a\"url(x ")" ";color:red}body{display:none;x:" )}.tip{top:0}
```
