## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] whitespace[26,27] string[27,36|28,35] whitespace[36,37] right-parenthesis[37,38] comma[38,39] whitespace[39,40] function[40,44|40,43] whitespace[44,45] string[45,54|46,53] whitespace[54,55] right-parenthesis[55,56] comma[56,57] whitespace[57,58] function[58,62|58,61] whitespace[62,63] string[63,72|64,71] whitespace[72,73] right-parenthesis[73,74] semicolon[74,75] whitespace[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: QualifiedRule[0,77] block[2,77]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,74] name="background-image" name[4,20] value[22,74]
      value[0]: Function[22,38] name="url" name[22,25]
        value[0]: Whitespace[26,27] value=" "
        value[1]: String[27,36] value="foo.css" value[28,35]
        value[2]: Whitespace[36,37] value=" "
      value[1]: Comma[38,39] value=","
      value[2]: Whitespace[39,40] value=" "
      value[3]: Function[40,56] name="url" name[40,43]
        value[0]: Whitespace[44,45] value=" "
        value[1]: String[45,54] value="bar.css" value[46,53]
        value[2]: Whitespace[54,55] value=" "
      value[4]: Comma[56,57] value=","
      value[5]: Whitespace[57,58] value=" "
      value[6]: Function[58,74] name="url" name[58,61]
        value[0]: Whitespace[62,63] value=" "
        value[1]: String[63,72] value="baz.css" value[64,71]
        value[2]: Whitespace[72,73] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url("foo.css"), url("bar.css"), url("baz.css");
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(foo.css),url(bar.css),url(baz.css)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url( 'foo.css' ), url( 'bar.css' ), url( 'baz.css' ); }
```
