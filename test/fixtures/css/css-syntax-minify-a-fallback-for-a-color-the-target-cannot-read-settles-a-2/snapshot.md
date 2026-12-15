## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# semicolon[15,16] ident[16,21] colon[21,22] function[22,28|22,27] ident[28,32] whitespace[32,33] ident[33,36] whitespace[36,37] function[37,42|37,41] ident[42,43] delim[43,44] number[44,46]number right-parenthesis[46,47] whitespace[47,48] ident[48,49] whitespace[49,50] ident[50,51] right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="d00000" id name[9,15]
    declarations[1]: Declaration[16,52] name="color" name[16,21] value[22,52]
      value: Function[22,52] name="oklch" name[22,27]
        value[0]: Ident[28,32] value="from"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Ident[33,36] value="red"
        value[3]: Whitespace[36,37] value=" "
        value[4]: Function[37,47] name="calc" name[37,41]
          value[0]: Ident[42,43] value="l"
          value[1]: Delim[43,44] value="*"
          value[2]: Number[44,46] value=0.8 value[44,46]
        value[5]: Whitespace[47,48] value=" "
        value[6]: Ident[48,49] value="c"
        value[7]: Whitespace[49,50] value=" "
        value[8]: Ident[50,51] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #d00000;
  color: oklch(from red calc(l*0.8) c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:#d00000;color:oklch(from red calc(l*.8) c h)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#d00000;color:oklch(from red calc(l*.8) c h)}
```

## prints {"mode":"copy"}: code

```
a{color:#d00000;color:oklch(from red calc(l*.8) c h)}
```
