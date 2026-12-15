## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] whitespace[8,10] string[10,27|11,26] whitespace[27,29] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="p" name[2,3] value[4,30]
      value: Function[4,30] name="url" name[4,7]
        value[0]: Whitespace[8,10] value="  "
        value[1]: String[10,27] value="http://test.com" value[11,26]
        value[2]: Whitespace[27,29] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  p: url("http://test.com");
}

```

## prints {"mode":"minify"}: code

```
a{p:url(http://test.com)}
```

## prints {"mode":"copy"}: code

```
a{p:url(  'http://test.com'  )}
```
