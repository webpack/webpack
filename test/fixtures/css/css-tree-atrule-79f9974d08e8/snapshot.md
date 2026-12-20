## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] whitespace[17,18] function[18,27|18,26] whitespace[27,29] dimension[29,32|29,30|30,32]integer whitespace[32,34] right-parenthesis[34,35] semicolon[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,35] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,17] value="test" value[12,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,35] name="supports" name[18,26]
      value[0]: Whitespace[27,29] value="  "
      value[1]: Dimension[29,32] name="px" value=2 integer name[30,32] value[29,30]
      value[2]: Whitespace[32,34] value="  "
```

## prints {"mode":"beautify"}: code

```
@import url(test) supports(  2px  );

```

## prints {"mode":"minify"}: code

```
@import url(test) supports(2px);
```

## prints {"mode":"copy"}: code

```
@import url(test) supports(  2px  );
```
