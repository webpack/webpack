## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] whitespace[13,14] at-keyword[14,21|15,21] whitespace[21,22] function[22,26|22,25] string[26,35|27,34] right-parenthesis[35,36] semicolon[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: AtRule[0,13] name="layer" name[1,6] block[11,13]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="foo"
    prelude[2]: Whitespace[10,11] value=" "
  rules[1]: AtRule[14,36] name="import" name[15,21]
    prelude[0]: Whitespace[21,22] value=" "
    prelude[1]: Function[22,36] name="url" name[22,25]
      value: String[26,35] value="foo.css" value[27,34]
```

## prints {"mode":"beautify"}: code

```
@layer foo {
}
@import url("foo.css");

```

## prints {"mode":"minify"}: code

```
@layer foo{}@import url(foo.css);
```

## prints {"mode":"copy"}: code

```
@layer foo {}
@import url('foo.css');
```
