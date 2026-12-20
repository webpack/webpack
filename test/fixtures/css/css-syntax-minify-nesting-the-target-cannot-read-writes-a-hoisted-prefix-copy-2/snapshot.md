## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,12] left-curly-bracket[12,13] ident[13,25] colon[25,26] ident[26,31] whitespace[31,32] ident[32,36] right-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] function[45,56|45,55] ident[56,59] comma[59,60] ident[60,64] right-parenthesis[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules[0]: QualifiedRule[0,37] block[12,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="fullscreen"
    declarations: Declaration[13,36] name="color-scheme" name[13,25] value[26,36]
      value[0]: Ident[26,31] value="light"
      value[1]: Whitespace[31,32] value=" "
      value[2]: Ident[32,36] value="dark"
  rules[1]: QualifiedRule[37,66] block[38,66]
    prelude: Ident[37,38] value="b"
    declarations: Declaration[39,65] name="color" name[39,44] value[45,65]
      value: Function[45,65] name="light-dark" name[45,55]
        value[0]: Ident[56,59] value="red"
        value[1]: Comma[59,60] value=","
        value[2]: Ident[60,64] value="blue"
```

## prints {"mode":"beautify"}: code

```
a:fullscreen {
  color-scheme: light dark;
}
b {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a:fullscreen{color-scheme:light dark}b{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}a:fullscreen{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a:fullscreen{color-scheme:light dark}b{color:light-dark(red,blue)}
```
