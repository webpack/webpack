## tokenizes: tokens

```
at-keyword[0,9|1,9] left-parenthesis[9,10] whitespace[10,11] left-parenthesis[11,12] ident[12,19] colon[19,20] ident[20,24] right-parenthesis[24,25] left-curly-bracket[25,26] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="supports" name[1,9]
    prelude: SimpleBlock[9,28] value="("
      value[0]: Whitespace[10,11] value=" "
      value[1]: SimpleBlock[11,25] value="("
        value[0]: Ident[12,19] value="display"
        value[1]: Colon[19,20] value=":"
        value[2]: Ident[20,24] value="grid"
      value[2]: SimpleBlock[25,28] value="{"
        value: RightParenthesis[26,27] value=")"
```

## prints {"mode":"beautify"}: code

```
@supports ((display: grid){)});

```

## prints {"mode":"minify"}: code

```
@supports((display:grid){)});
```

## prints {"environment":{"browsers":["chrome 130"]},"transforms":{"shortenSelectors":false},"mode":"minify"}: code

```
@supports((display:grid){)});
```

## prints {"mode":"copy"}: code

```
@supports( (display:grid){)}
```
