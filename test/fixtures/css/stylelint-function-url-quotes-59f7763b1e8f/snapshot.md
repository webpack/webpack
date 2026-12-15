## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,29|21,28] whitespace[29,30] function[30,42|30,41] ident[42,51] right-parenthesis[51,52] right-parenthesis[52,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,53] name="background" name[4,14] value[16,53]
      value: Function[16,53] name="url" name[16,19]
        value[0]: String[20,29] value="foo.svg" value[21,28]
        value[1]: Whitespace[29,30] value=" "
        value[2]: Function[30,52] name="crossorigin" name[30,41]
          value: Ident[42,51] value="anonymous"
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("foo.svg" crossorigin(anonymous));
}

```

## prints {"mode":"minify"}: code

```
a{background:url("foo.svg" crossorigin(anonymous))}
```

## prints {"mode":"copy"}: code

```
a { background: url('foo.svg' crossorigin(anonymous)); }
```
