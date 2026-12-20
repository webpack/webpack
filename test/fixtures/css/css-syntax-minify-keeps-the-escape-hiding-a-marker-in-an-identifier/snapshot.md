## tokenizes: tokens

```
delim[0,1] ident[1,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,43] colon[43,44] whitespace[44,45] ident[45,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,51] delim[51,52] ident[52,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] ident[61,66] colon[66,67] whitespace[67,68] ident[68,72] whitespace[72,73] right-curly-bracket[73,74] whitespace[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules[0]: QualifiedRule[0,50] block[36,50]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,35] value="__WEBPACK_CSS_PUBLIC_PATH_AUTO__"
    prelude[2]: Whitespace[35,36] value=" "
    declarations: Declaration[38,49] name="color" name[38,43] value[45,48]
      value: Ident[45,48] value="red"
  rules[1]: QualifiedRule[51,74] block[59,74]
    prelude[0]: Delim[51,52] value="."
    prelude[1]: Ident[52,58] value="Abc"
    prelude[2]: Whitespace[58,59] value=" "
    declarations: Declaration[61,73] name="color" name[61,66] value[68,72]
      value: Ident[68,72] value="blue"
```

## prints {"mode":"beautify"}: code

```
.\5F_WEBPACK_CSS_PUBLIC_PATH_AUTO__ {
  color: red;
}
.\41 bc {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.\5F_WEBPACK_CSS_PUBLIC_PATH_AUTO__{color:red}.Abc{color:blue}
```

## prints {"mode":"copy"}: code

```
.\5F_WEBPACK_CSS_PUBLIC_PATH_AUTO__ { color: red }
.\41 bc { color: blue }

```
