## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] whitespace[29,30] dimension[30,36|30,34|34,36]number right-parenthesis[36,37] semicolon[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,37] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,37] value="("
      value[0]: Ident[19,28] value="MAX-WIDTH"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Dimension[30,36] name="em" value=30 name[34,36] value[30,34]
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (max-width: 30em);

```

## prints {"mode":"minify"}: code

```
@custom-media --m (width<=30em);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@custom-media --m (width<=30em);
```

## prints {"mode":"copy"}: code

```
@custom-media --m (MAX-WIDTH: 30.0em);
```
