## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,21] whitespace[21,22] ident[22,25] whitespace[25,26] ident[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] function[30,35|30,34] ident[35,36] whitespace[36,37] delim[37,38] whitespace[38,39] number[39,40]integer right-parenthesis[40,41] whitespace[41,42] delim[42,43] whitespace[43,44] ident[44,49] right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,50] name="color" name[4,9] value[11,50]
      value: Function[11,50] name="oklch" name[11,16]
        value[0]: Ident[17,21] value="from"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,25] value="red"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Ident[26,27] value="l"
        value[5]: Whitespace[27,28] value=" "
        value[6]: Ident[28,29] value="c"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Function[30,41] name="calc" name[30,34]
          value[0]: Ident[35,36] value="h"
          value[1]: Whitespace[36,37] value=" "
          value[2]: Delim[37,38] value="/"
          value[3]: Whitespace[38,39] value=" "
          value[4]: Number[39,40] value=2 integer value[39,40]
        value[9]: Whitespace[41,42] value=" "
        value[10]: Delim[42,43] value="/"
        value[11]: Whitespace[43,44] value=" "
        value[12]: Ident[44,49] value="alpha"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from red l c calc(h / 2) / alpha);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(from red l c calc(h/2) / alpha)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(from red l c calc(h / 2) / alpha); }
```
