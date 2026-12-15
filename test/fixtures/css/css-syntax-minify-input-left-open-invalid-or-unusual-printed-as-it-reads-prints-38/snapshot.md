## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] dimension[17,20|17,19|19,20]integer left-curly-bracket[20,21] ident[21,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="supports" name[1,9]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,16] value="width"
      value[1]: Colon[16,17] value=":"
      value[2]: Dimension[17,20] name="p" value=16 integer name[19,20] value[17,19]
      value[3]: SimpleBlock[20,25] value="{"
        value[0]: Ident[21,22] value="x"
        value[1]: RightParenthesis[22,23] value=")"
        value[2]: SimpleBlock[23,25] value="{"
          value: Ident[24,25] value="a"
```

## prints {"mode":"beautify"}: code

```
@supports (width: 16p{x){a}});

```

## prints {"mode":"minify"}: code

```
@supports(width:16p{x){a}});
```

## prints {"environment":{"browsers":["samsung 4"]},"mode":"minify"}: code

```
@supports(width:16p{x){a}});
```

## prints {"mode":"copy"}: code

```
@supports (width:16p{x){a
```
