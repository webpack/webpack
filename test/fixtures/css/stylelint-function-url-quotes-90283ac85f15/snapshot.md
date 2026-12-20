## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] ident[31,34] colon[34,35] whitespace[35,36] function[36,40|36,39] string[40,49|41,48] right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="font-face" name[1,10] block[11,53]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,29] name="font-family" name[13,24] value[26,29]
      value: Ident[26,29] value="foo"
    declarations[1]: Declaration[31,50] name="src" name[31,34] value[36,50]
      value: Function[36,50] name="url" name[36,39]
        value: String[40,49] value="foo.ttf" value[41,48]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: foo;
  src: url("foo.ttf");
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:foo;src:url(foo.ttf)}
```

## prints {"mode":"copy"}: code

```
@font-face { font-family: foo; src: url('foo.ttf'); }
```
