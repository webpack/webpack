## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,3] delim[3,4] delim[4,5] string[5,9|6,8] right-square-bracket[9,10] left-curly-bracket[10,11] delim[11,12] colon[12,13] ident[13,18] left-curly-bracket[18,19] ident[19,31] colon[31,32] ident[32,37] whitespace[37,38] ident[38,42] right-curly-bracket[42,43] right-curly-bracket[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] function[52,63|52,62] ident[63,66] comma[66,67] ident[67,71] right-parenthesis[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: QualifiedRule[0,44] block[10,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,10] value="["
      value[0]: Ident[2,3] value="x"
      value[1]: Delim[3,4] value="$"
      value[2]: Delim[4,5] value="="
      value[3]: String[5,9] value="$&" value[6,8]
    rules: QualifiedRule[11,43] block[18,43]
      prelude[0]: Delim[11,12] value="&"
      prelude[1]: Colon[12,13] value=":"
      prelude[2]: Ident[13,18] value="hover"
      declarations: Declaration[19,42] name="color-scheme" name[19,31] value[32,42]
        value[0]: Ident[32,37] value="light"
        value[1]: Whitespace[37,38] value=" "
        value[2]: Ident[38,42] value="dark"
  rules[1]: QualifiedRule[44,73] block[45,73]
    prelude: Ident[44,45] value="b"
    declarations: Declaration[46,72] name="color" name[46,51] value[52,72]
      value: Function[52,72] name="light-dark" name[52,62]
        value[0]: Ident[63,66] value="red"
        value[1]: Comma[66,67] value=","
        value[2]: Ident[67,71] value="blue"
```

## prints {"mode":"beautify"}: code

```
a[x$="$&"] {
  &:hover {
    color-scheme: light dark;
  }
}
b {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a[x$="$&"]{&:hover{color-scheme:light dark}}b{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a[x$="$&"]:hover{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a[x$="$&"]:hover{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a[x$="$&"]{&:hover{color-scheme:light dark}}b{color:light-dark(red,blue)}
```
