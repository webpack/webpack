## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] ident[19,22] whitespace[22,23] function[23,28|23,27] ident[28,29] whitespace[29,30] delim[30,31] whitespace[31,32] number[32,35]number right-parenthesis[35,36] whitespace[36,37] ident[37,38] whitespace[38,39] ident[39,40] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="color" name[2,7] value[8,41]
      value: Function[8,41] name="oklch" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Ident[19,22] value="red"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Function[23,36] name="calc" name[23,27]
          value[0]: Ident[28,29] value="l"
          value[1]: Whitespace[29,30] value=" "
          value[2]: Delim[30,31] value="*"
          value[3]: Whitespace[31,32] value=" "
          value[4]: Number[32,35] value=0.8 value[32,35]
        value[5]: Whitespace[36,37] value=" "
        value[6]: Ident[37,38] value="c"
        value[7]: Whitespace[38,39] value=" "
        value[8]: Ident[39,40] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from red calc(l * 0.8) c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(from red calc(l*.8) c h)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#d00000;color:oklch(from red calc(l*.8) c h)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(from red calc(l * 0.8) c h)}
```
