## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,27] whitespace[27,28] number[28,29]integer whitespace[29,30] number[30,31]integer whitespace[31,32] number[32,33]integer whitespace[33,34] delim[34,35] whitespace[35,36] percentage[36,39|36,38]integer right-parenthesis[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="color" name[4,9] value[11,40]
      value: Function[11,40] name="color" name[11,16]
        value[0]: Ident[17,27] value="display-p3"
        value[1]: Whitespace[27,28] value=" "
        value[2]: Number[28,29] value=0 integer value[28,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,31] value=0 integer value[30,31]
        value[5]: Whitespace[31,32] value=" "
        value[6]: Number[32,33] value=0 integer value[32,33]
        value[7]: Whitespace[33,34] value=" "
        value[8]: Delim[34,35] value="/"
        value[9]: Whitespace[35,36] value=" "
        value[10]: Percentage[36,39] value=50 integer value[36,38]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(display-p3 0 0 0 / 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: color(display-p3 0 0 0 / 50%) }
```
