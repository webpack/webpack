## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,21|13,20] right-parenthesis[21,22] semicolon[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,34] semicolon[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,45] colon[45,46] whitespace[46,47] ident[47,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,22] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,22] name="url" name[8,11]
      value: String[12,21] value="foo.css" value[13,20]
```

## prints {"mode":"beautify"}: code

```
@import url("foo.css");

```

## prints {"mode":"minify"}: code

```
@import url(foo.css);
```

## prints {"mode":"copy"}: code

```
@import url("foo.css");
--foo: red;
a { color: blue; }
```
