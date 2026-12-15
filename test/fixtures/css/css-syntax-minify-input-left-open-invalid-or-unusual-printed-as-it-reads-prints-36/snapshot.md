## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,14] left-curly-bracket[14,15] ident[15,19] colon[19,20] ident[20,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] error[50,50]:eof-in-string string[30,50|31,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="supports" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,50] value="("
      value[0]: Ident[11,14] value="dis"
      value[1]: SimpleBlock[14,50] value="{"
        value[0]: Ident[15,19] value="play"
        value[1]: Colon[19,20] value=":"
        value[2]: Ident[20,24] value="grid"
        value[3]: RightParenthesis[24,25] value=")"
        value[4]: SimpleBlock[25,50] value="{"
          value[0]: Ident[26,27] value="a"
          value[1]: SimpleBlock[27,50] value="{"
            value[0]: Ident[28,29] value="b"
            value[1]: Colon[29,30] value=":"
            value[2]: String[30,50] value="x}a{!x/* c */ /* d" value[31,50]
```

## parses: errors

```
error[50,50]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
@supports (dis{play:grid){a{b:"x\}a{!x/* c */ /* d"}}});

```

## prints {"mode":"minify"}: code

```
@supports(dis{play:grid){a{b:"x\}a{!x/* c */ /* d"}}});
```

## prints {"environment":{"browsers":["chrome 60"]},"transforms":{"rewriteEscapes":false,"shortenColors":false},"mode":"minify"}: code

```
@supports(dis{play:grid){a{b:"x\}a{!x/* c */ /* d"}}});
```

## prints {"mode":"copy"}: code

```
@supports (dis{play:grid){a{b:"x\}a{!x/* c */ /* d
```
