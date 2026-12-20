## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,31|22,30] string[31,38|32,37] comma[38,39] whitespace[39,40] ident[40,44] delim[44,45] url[45,52|49,51] right-parenthesis[52,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,53] name="background-image" name[4,20] value[22,53]
      value: Function[22,53] name="svg-load" name[22,30]
        value[0]: String[31,38] value="x.svg" value[32,37]
        value[1]: Comma[38,39] value=","
        value[2]: Whitespace[39,40] value=" "
        value[3]: Ident[40,44] value="fill"
        value[4]: Delim[44,45] value="="
        value[5]: Url[45,52] value="#a" value[49,51]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: svg-load("x.svg", fill=url(#a));
}

```

## prints {"mode":"minify"}: code

```
a{background-image:svg-load("x.svg",fill=url(#a))}
```

## prints {"mode":"copy"}: code

```
a { background-image: svg-load('x.svg', fill=url(#a)); }
```
