## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,27|15,26] ident[27,35] whitespace[35,36] ident[36,41] right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="min-width" name[4,13] value[15,42]
      value: Function[15,42] name="anchor-size" name[15,26]
        value[0]: Ident[27,35] value="--button"
        value[1]: Whitespace[35,36] value=" "
        value[2]: Ident[36,41] value="width"
```

## prints {"mode":"beautify"}: code

```
a {
  min-width: anchor-size(--button width);
}

```

## prints {"mode":"minify"}: code

```
a{min-width:anchor-size(--button width)}
```

## prints {"mode":"copy"}: code

```
a { min-width: anchor-size(--button width); }
```
