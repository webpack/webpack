## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer hash[16,25|17,25] semicolon[25,26] ident[26,36] colon[36,37] number[37,38]integer whitespace[38,39] number[39,40]integer whitespace[40,41] function[41,47|41,46] ident[47,51] whitespace[51,52] hash[52,59|53,59] whitespace[59,60] ident[60,61] whitespace[61,62] ident[62,63] whitespace[63,64] ident[64,65] delim[65,66] number[66,67]integer right-parenthesis[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[1,69]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="box-shadow" name[2,12] value[13,25]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Hash[16,25] value="215db000" name[17,25]
    declarations[1]: Declaration[26,68] name="box-shadow" name[26,36] value[37,68]
      value[0]: Number[37,38] value=0 integer value[37,38]
      value[1]: Whitespace[38,39] value=" "
      value[2]: Number[39,40] value=0 integer value[39,40]
      value[3]: Whitespace[40,41] value=" "
      value[4]: Function[41,68] name="oklch" name[41,46]
        value[0]: Ident[47,51] value="from"
        value[1]: Whitespace[51,52] value=" "
        value[2]: Hash[52,59] value="215db0" name[53,59]
        value[3]: Whitespace[59,60] value=" "
        value[4]: Ident[60,61] value="l"
        value[5]: Whitespace[61,62] value=" "
        value[6]: Ident[62,63] value="c"
        value[7]: Whitespace[63,64] value=" "
        value[8]: Ident[64,65] value="h"
        value[9]: Delim[65,66] value="/"
        value[10]: Number[66,67] value=0 integer value[66,67]
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 0#215db000;
  box-shadow: 0 0 oklch(from #215db0 l c h/0);
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0#215db000;box-shadow:0 0 oklch(from #215db0 l c h/0)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{box-shadow:0 0#215db000;box-shadow:0 0 oklch(from #215db0 l c h/0)}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0#215db000;box-shadow:0 0 oklch(from #215db0 l c h/0)}
```
