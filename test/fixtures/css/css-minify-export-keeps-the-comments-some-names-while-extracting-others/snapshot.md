## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* ident[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] ident[15,16] right-curly-bracket[16,17] comment[17,26|19,24|17,19]/* ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] ident[30,31] right-curly-bracket[31,32] comment[32,42|34,40|32,34]/* end=42
```

## parses: tree

```
Stylesheet[11,42]
  rules[0]: QualifiedRule[11,17] block[12,17]
    prelude: Ident[11,12] value="a"
    declarations: Declaration[13,16] name="b" name[13,14] value[15,16]
      value: Ident[15,16] value="c"
  rules[1]: QualifiedRule[26,32] block[27,32]
    prelude: Ident[26,27] value="d"
    declarations: Declaration[28,31] name="e" name[28,29] value[30,31]
      value: Ident[30,31] value="f"
```

## prints {"mode":"minify"}: code

```
/*! keep */a{b:c}d{e:f}
```

## prints {"print":"cssMinify","extractComments":{"regexp":"foo"},"comments":"some"}: code

```
/*! keep */a{b:c}d{e:f}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["/*! keep */a{b:c}/* foo */d{e:f}/* drop */"],"names":[],"mappings":"WAAW,MAAe"}
── extractedComments
/* foo */
```
