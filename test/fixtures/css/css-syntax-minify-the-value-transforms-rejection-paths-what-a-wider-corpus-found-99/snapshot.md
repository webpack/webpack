## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] function[17,23|17,22] ident[23,27] whitespace[27,28] hash[28,35|29,35] whitespace[35,36] ident[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] ident[40,41] delim[41,42] number[42,43]integer right-parenthesis[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[1,45]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,44] name="box-shadow" name[2,12] value[13,44]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Function[17,44] name="oklch" name[17,22]
        value[0]: Ident[23,27] value="from"
        value[1]: Whitespace[27,28] value=" "
        value[2]: Hash[28,35] value="215db0" name[29,35]
        value[3]: Whitespace[35,36] value=" "
        value[4]: Ident[36,37] value="l"
        value[5]: Whitespace[37,38] value=" "
        value[6]: Ident[38,39] value="c"
        value[7]: Whitespace[39,40] value=" "
        value[8]: Ident[40,41] value="h"
        value[9]: Delim[41,42] value="/"
        value[10]: Number[42,43] value=0 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 0 oklch(from #215db0 l c h/0);
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 oklch(from #215db0 l c h/0)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{box-shadow:0 0#215db000;box-shadow:0 0 oklch(from #215db0 l c h/0)}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 oklch(from #215db0 l c h/0)}
```
