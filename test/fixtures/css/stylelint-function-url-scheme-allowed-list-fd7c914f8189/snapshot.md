## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] string[26,31|27,30] semicolon[31,32] whitespace[32,33] ident[33,36] colon[36,37] whitespace[37,38] function[38,42|38,41] string[42,75|43,74] right-parenthesis[75,76] semicolon[76,77] whitespace[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: AtRule[0,79] name="font-face" name[1,10] block[11,79]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,31] name="font-family" name[13,24] value[26,31]
      value: String[26,31] value="foo" value[27,30]
    declarations[1]: Declaration[33,76] name="src" name[33,36] value[38,76]
      value: Function[38,76] name="url" name[38,41]
        value: String[42,75] value="http://www.example.com/file.jpg" value[43,74]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "foo";
  src: url("http://www.example.com/file.jpg");
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:foo;src:url(http://www.example.com/file.jpg)}
```

## prints {"mode":"copy"}: code

```
@font-face { font-family: 'foo'; src: url('http://www.example.com/file.jpg'); }
```
