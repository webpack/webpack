## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] error[22,22]:eof-in-string string[18,22|19,22] end=22
```

## parses: tree

```
Stylesheet[11,22]
  rules: QualifiedRule[11,22] block[13,22]
    prelude[0]: Delim[11,12] value="."
    prelude[1]: Ident[12,13] value="b"
    declarations: Declaration[14,22] name="--x" name[14,17] value[18,22]
      value: String[18,22] value="foo" value[19,22]
```

## parses: errors

```
error[22,22]:eof-in-string
```

## prints {"mode":"minify"}: code

```
/*! keep */.b{--x:"foo
```

## prints {"print":"cssMinify","minimizer":{"asset":"a.css","extractComments":true}}: code

```
.b{--x:"foo"}
```

## prints {"print":"cssMinify","minimizer":{"asset":"a.css","extractComments":true}}: minimizer

```
{"map":{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":["/*! keep */.b{--x:\"foo"],"names":[],"mappings":"AAAW"},"extractedComments":["/*! keep */"]}
```
