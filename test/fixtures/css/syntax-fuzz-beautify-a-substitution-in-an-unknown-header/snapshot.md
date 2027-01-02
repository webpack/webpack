## tokenizes: tokens

```
at-keyword[0,11|1,11] left-parenthesis[11,12] ident[12,13] delim[13,14] function[14,19|14,18] ident[19,22] right-parenthesis[22,23] function[23,27|23,26] ident[27,30] right-parenthesis[30,31] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] at-keyword[34,36|35,36] whitespace[36,37] left-parenthesis[37,38] ident[38,39] delim[39,40] function[40,42|40,41] ident[42,43] right-parenthesis[43,44] function[44,46|44,45] ident[46,47] right-parenthesis[47,48] right-parenthesis[48,49] semicolon[49,50] whitespace[50,51] at-keyword[51,53|52,53] whitespace[53,54] function[54,56|54,55] ident[56,57] delim[57,58] function[58,60|58,59] ident[60,61] right-parenthesis[61,62] function[62,66|62,65] ident[66,69] right-parenthesis[69,70] right-parenthesis[70,71] semicolon[71,72] whitespace[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: AtRule[0,32] name="importcalc" name[1,11]
    prelude: SimpleBlock[11,32] value="("
      value[0]: Ident[12,13] value="a"
      value[1]: Delim[13,14] value="*"
      value[2]: Function[14,23] name="avar" name[14,18]
        value: Ident[19,22] value="--x"
      value[3]: Function[23,31] name="var" name[23,26]
        value: Ident[27,30] value="--x"
  rules[1]: AtRule[34,49] name="a" name[35,36]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: SimpleBlock[37,49] value="("
      value[0]: Ident[38,39] value="a"
      value[1]: Delim[39,40] value="*"
      value[2]: Function[40,44] name="b" name[40,41]
        value: Ident[42,43] value="x"
      value[3]: Function[44,48] name="c" name[44,45]
        value: Ident[46,47] value="x"
  rules[2]: AtRule[51,71] name="a" name[52,53]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Function[54,71] name="b" name[54,55]
      value[0]: Ident[56,57] value="a"
      value[1]: Delim[57,58] value="*"
      value[2]: Function[58,62] name="c" name[58,59]
        value: Ident[60,61] value="x"
      value[3]: Function[62,70] name="var" name[62,65]
        value: Ident[66,69] value="--x"
```

## prints {"mode":"beautify"}: code

```
@importcalc (a * avar(--x)var(--x));
@a (a * b(x) c(x));
@a b(a * c(x)var(--x));

```

## prints {"mode":"minify"}: code

```
@importcalc (a*avar(--x)var(--x));@a (a*b(x)c(x));@a b(a*c(x)var(--x));
```

## prints {"mode":"copy"}: code

```
@importcalc(a*avar(--x)var(--x));
@a (a*b(x)c(x));
@a b(a*c(x)var(--x));

```
