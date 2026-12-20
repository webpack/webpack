## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] comma[10,11] whitespace[11,12] ident[12,15] delim[15,16] ident[16,19] whitespace[19,20] comma[20,21] whitespace[21,22] ident[22,25] delim[25,26] ident[26,29] delim[29,30] ident[30,33] semicolon[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,33] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="foo"
    prelude[2]: Comma[10,11] value=","
    prelude[3]: Whitespace[11,12] value=" "
    prelude[4]: Ident[12,15] value="foo"
    prelude[5]: Delim[15,16] value="."
    prelude[6]: Ident[16,19] value="bar"
    prelude[7]: Whitespace[19,20] value=" "
    prelude[8]: Comma[20,21] value=","
    prelude[9]: Whitespace[21,22] value=" "
    prelude[10]: Ident[22,25] value="foo"
    prelude[11]: Delim[25,26] value="."
    prelude[12]: Ident[26,29] value="bar"
    prelude[13]: Delim[29,30] value="."
    prelude[14]: Ident[30,33] value="baz"
```

## prints {"mode":"beautify"}: code

```
@layer foo, foo.bar, foo.bar.baz;

```

## prints {"mode":"minify"}: code

```
@layer foo,foo.bar,foo.bar.baz;
```

## prints {"mode":"copy"}: code

```
@layer foo, foo.bar , foo.bar.baz;
```
