## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,24] name="width" name[3,8] value[9,24]
      value: Function[9,24] name="calc" name[9,13]
        value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value="+"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Dimension[20,23] name="px" value=2 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
.a {
  width: calc(1px + 2px);
}

```

## prints {"mode":"minify"}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"reduceFunctions":false}}: code

```
.a{width:calc(1px + 2px)}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"mergeRules":false}}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"normalizeQuotes":false}}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"shortenMediaQueries":false}}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
.a{width:3px}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
.a{width:3px}
```

## prints {"mode":"copy"}: code

```
.a{width:calc(1px + 2px)}
```
