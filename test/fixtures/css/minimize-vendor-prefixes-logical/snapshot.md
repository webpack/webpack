## tokenizes: tokens

```
comment[0,137|2,135|0,2]/* whitespace[137,139] comment[139,173|141,171|139,141]/* whitespace[173,174] delim[174,175] ident[175,178] whitespace[178,179] left-curly-bracket[179,180] whitespace[180,181] ident[181,192] colon[192,193] whitespace[193,194] dimension[194,198|194,196|196,198]integer semicolon[198,199] whitespace[199,200] ident[200,210] colon[210,211] whitespace[211,212] dimension[212,216|212,214|214,216]integer whitespace[216,217] right-curly-bracket[217,218] whitespace[218,219] comment[219,298|221,296|219,221]/* whitespace[298,299] delim[299,300] ident[300,303] whitespace[303,304] left-curly-bracket[304,305] whitespace[305,306] ident[306,321] colon[321,322] whitespace[322,323] dimension[323,326|323,324|324,326]integer semicolon[326,327] whitespace[327,328] ident[328,343] colon[343,344] whitespace[344,345] dimension[345,349|345,347|347,349]integer whitespace[349,350] right-curly-bracket[350,351] whitespace[351,352] comment[352,419|354,417|352,354]/* whitespace[419,420] delim[420,421] ident[421,424] whitespace[424,425] left-curly-bracket[425,426] whitespace[426,427] ident[427,441] colon[441,442] whitespace[442,443] dimension[443,446|443,444|444,446]integer semicolon[446,447] whitespace[447,448] ident[448,462] colon[462,463] whitespace[463,464] dimension[464,468|464,466|466,468]integer whitespace[468,469] right-curly-bracket[469,470] whitespace[470,471] end=471
```

## parses: tree

```
Stylesheet[137,471]
  rules[0]: QualifiedRule[174,218] block[179,218]
    prelude[0]: Delim[174,175] value="."
    prelude[1]: Ident[175,178] value="t01"
    prelude[2]: Whitespace[178,179] value=" "
    declarations[0]: Declaration[181,198] name="inline-size" name[181,192] value[194,198]
      value: Dimension[194,198] name="em" value=20 integer name[196,198] value[194,196]
    declarations[1]: Declaration[200,217] name="block-size" name[200,210] value[212,216]
      value: Dimension[212,216] name="em" value=10 integer name[214,216] value[212,214]
  rules[1]: QualifiedRule[299,351] block[304,351]
    prelude[0]: Delim[299,300] value="."
    prelude[1]: Ident[300,303] value="t02"
    prelude[2]: Whitespace[303,304] value=" "
    declarations[0]: Declaration[306,326] name="min-inline-size" name[306,321] value[323,326]
      value: Dimension[323,326] name="em" value=1 integer name[324,326] value[323,324]
    declarations[1]: Declaration[328,350] name="max-inline-size" name[328,343] value[345,349]
      value: Dimension[345,349] name="em" value=30 integer name[347,349] value[345,347]
  rules[2]: QualifiedRule[420,470] block[425,470]
    prelude[0]: Delim[420,421] value="."
    prelude[1]: Ident[421,424] value="t03"
    prelude[2]: Whitespace[424,425] value=" "
    declarations[0]: Declaration[427,446] name="min-block-size" name[427,441] value[443,446]
      value: Dimension[443,446] name="em" value=2 integer name[444,446] value[443,444]
    declarations[1]: Declaration[448,469] name="max-block-size" name[448,462] value[464,468]
      value: Dimension[464,468] name="em" value=40 integer name[466,468] value[464,466]
```

## prints {"mode":"beautify"}: code

```
/* WebKit named logical sizing after the physical axis, and took the standard
   names for all six properties together in Safari 12.1. */

/*! the two renames BCD records */
.t01 {
  inline-size: 20em;
  block-size: 10em;
}
/*! the four it files as a prefix on the standard name, which nothing parsed */
.t02 {
  min-inline-size: 1em;
  max-inline-size: 30em;
}
/*! the block axis reads the physical height, the same way round */
.t03 {
  min-block-size: 2em;
  max-block-size: 40em;
}

```

## prints {"mode":"minify"}: code

```
/*! the two renames BCD records */.t01{inline-size:20em;block-size:10em}/*! the four it files as a prefix on the standard name, which nothing parsed */.t02{min-inline-size:1em;max-inline-size:30em}/*! the block axis reads the physical height, the same way round */.t03{min-block-size:2em;max-block-size:40em}
```

## prints {"mode":"minify","environment":{"browsers":["safari 12"]}}: code

```
/*! the two renames BCD records */.t01{-webkit-logical-width:20em;inline-size:20em;-webkit-logical-height:10em;block-size:10em}/*! the four it files as a prefix on the standard name, which nothing parsed */.t02{-webkit-min-logical-width:1em;min-inline-size:1em;-webkit-max-logical-width:30em;max-inline-size:30em}/*! the block axis reads the physical height, the same way round */.t03{-webkit-min-logical-height:2em;min-block-size:2em;-webkit-max-logical-height:40em;max-block-size:40em}
```

## prints {"mode":"copy"}: code

```
/* WebKit named logical sizing after the physical axis, and took the standard
   names for all six properties together in Safari 12.1. */

/*! the two renames BCD records */
.t01 { inline-size: 20em; block-size: 10em }
/*! the four it files as a prefix on the standard name, which nothing parsed */
.t02 { min-inline-size: 1em; max-inline-size: 30em }
/*! the block axis reads the physical height, the same way round */
.t03 { min-block-size: 2em; max-block-size: 40em }

```
