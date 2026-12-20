## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] ident[8,10] whitespace[10,13] function[13,15|13,14] delim[15,16] delim[16,17] ident[17,22] delim[22,23] ident[23,33] delim[33,34] ident[34,37] delim[37,38] ident[38,41] delim[41,42] ident[42,48] delim[48,49] ident[49,53] delim[53,54] ident[54,58] colon[58,59] number[59,62]integer comma[62,63] dimension[63,72|63,66|66,72]integer right-parenthesis[72,73] semicolon[73,74] whitespace[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: AtRule[0,73] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Ident[8,10] value="ur"
    prelude[2]: Whitespace[10,13] value="\n  "
    prelude[3]: Function[13,73] name="l" name[13,14]
      value[0]: Delim[15,16] value="/"
      value[1]: Delim[16,17] value="/"
      value[2]: Ident[17,22] value="fonts"
      value[3]: Delim[22,23] value="."
      value[4]: Ident[23,33] value="googleapis"
      value[5]: Delim[33,34] value="."
      value[6]: Ident[34,37] value="com"
      value[7]: Delim[37,38] value="/"
      value[8]: Ident[38,41] value="css"
      value[9]: Delim[41,42] value="?"
      value[10]: Ident[42,48] value="family"
      value[11]: Delim[48,49] value="="
      value[12]: Ident[49,53] value="Open"
      value[13]: Delim[53,54] value="+"
      value[14]: Ident[54,58] value="Sans"
      value[15]: Colon[58,59] value=":"
      value[16]: Number[59,62] value=400 integer value[59,62]
      value[17]: Comma[62,63] value=","
      value[18]: Dimension[63,72] name="italic" value=400 integer name[66,72] value[63,66]
```

## prints {"mode":"beautify"}: code

```
@import ur
  l(//fonts.googleapis.com/css?family=Open+Sans:400,400italic);

```

## prints {"mode":"minify"}: code

```
@import ur l(//fonts.googleapis.com/css?family=Open+Sans:400,400italic);
```
