## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,16] at-keyword[16,23|17,23] whitespace[23,24] function[24,28|24,27] string[28,37|29,36] right-parenthesis[37,38] semicolon[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: AtRule[0,15] name="media" name[1,6] block[13,15]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
  rules[1]: AtRule[16,38] name="import" name[17,23]
    prelude[0]: Whitespace[23,24] value=" "
    prelude[1]: Function[24,38] name="url" name[24,27]
      value: String[28,37] value="foo.css" value[29,36]
```

## prints {"mode":"beautify"}: code

```
@media print {
}
@import url("foo.css");

```

## prints {"mode":"minify"}: code

```
@media print{}@import url(foo.css);
```

## prints {"mode":"copy"}: code

```
@media print {}
@import url('foo.css');
```
