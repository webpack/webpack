## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] ident[31,34] colon[34,35] whitespace[35,36] function[36,40|36,39] whitespace[40,41] string[41,50|42,49] whitespace[50,51] right-parenthesis[51,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="font-face" name[1,10] block[11,55]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,29] name="font-family" name[13,24] value[26,29]
      value: Ident[26,29] value="foo"
    declarations[1]: Declaration[31,52] name="src" name[31,34] value[36,52]
      value: Function[36,52] name="url" name[36,39]
        value[0]: Whitespace[40,41] value=" "
        value[1]: String[41,50] value="foo.ttf" value[42,49]
        value[2]: Whitespace[50,51] value=" "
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
@font-face { font-family: foo; src: url( 'foo.ttf' ); }
```
