## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] ident[20,32] whitespace[32,33] ident[33,45] whitespace[45,46] ident[46,48] whitespace[48,49] ident[49,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="clip-path" name[2,11] value[12,54]
      value: Function[12,54] name="ellipse" name[12,19]
        value[0]: Ident[20,32] value="closest-side"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Ident[33,45] value="closest-side"
        value[3]: Whitespace[45,46] value=" "
        value[4]: Ident[46,48] value="at"
        value[5]: Whitespace[48,49] value=" "
        value[6]: Ident[49,53] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: ellipse(closest-side closest-side at left);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:ellipse(at left)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:ellipse(closest-side closest-side at left)}
```
