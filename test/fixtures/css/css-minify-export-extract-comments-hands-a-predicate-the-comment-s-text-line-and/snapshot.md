## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* whitespace[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,15] comment[15,22|17,20|15,17]/* whitespace[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] comment[28,35|30,33|28,30]/* whitespace[35,36] end=36
```

## parses: tree

```
Stylesheet[8,36]
  rules[0]: QualifiedRule[9,13] block[11,13]
    prelude[0]: Delim[9,10] value="."
    prelude[1]: Ident[10,11] value="a"
  rules[1]: QualifiedRule[23,27] block[25,27]
    prelude[0]: Delim[23,24] value="."
    prelude[1]: Ident[24,25] value="b"
```

## prints {"mode":"minify"}: code

```
/*! a */
```

## prints {"print":"cssMinify","extractComments":{"fixture":"extractNone"},"minimizer":{"asset":"a.css"},"check":{"fixture":"check"}}: minimizer

```
{"map":{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":["/*! a */\n.a{}\n\t/* b */\n.b{} /* c */\n"],"names":[],"mappings":""}}
```

## prints {"print":"cssMinify","extractComments":{"fixture":"extractNone"},"minimizer":{"asset":"a.css"},"check":{"fixture":"check"}}: check

```
{"extractNone":[[[{"value":"! a ","line":1,"col":0}],false],[[{"value":" b ","line":3,"col":1}],false],[[{"value":" c ","line":4,"col":5}],false]]}
```
