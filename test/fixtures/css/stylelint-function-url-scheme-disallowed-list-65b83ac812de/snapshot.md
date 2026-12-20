## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] string[26,31|27,30] semicolon[31,32] whitespace[32,33] ident[33,36] colon[36,37] whitespace[37,38] function[38,42|38,41] string[42,76|43,75] right-parenthesis[76,77] semicolon[77,78] whitespace[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: AtRule[0,80] name="font-face" name[1,10] block[11,80]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,31] name="font-family" name[13,24] value[26,31]
      value: String[26,31] value="foo" value[27,30]
    declarations[1]: Declaration[33,77] name="src" name[33,36] value[38,77]
      value: Function[38,77] name="url" name[38,41]
        value: String[42,76] value="https://www.example.com/file.jpg" value[43,75]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "foo";
  src: url("https://www.example.com/file.jpg");
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:foo;src:url(https://www.example.com/file.jpg)}
```

## prints {"mode":"copy"}: code

```
@font-face { font-family: 'foo'; src: url('https://www.example.com/file.jpg'); }
```
