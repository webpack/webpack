## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,26|11,25] semicolon[26,27] ident[27,32] colon[32,33] function[33,44|33,43] ident[44,47] comma[47,48] ident[48,52] right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="content" name[2,9] value[10,26]
      value: String[10,26] value="color-scheme:x" value[11,25]
    declarations[1]: Declaration[27,53] name="color" name[27,32] value[33,53]
      value: Function[33,53] name="light-dark" name[33,43]
        value[0]: Ident[44,47] value="red"
        value[1]: Comma[47,48] value=","
        value[2]: Ident[48,52] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  content: "color-scheme:x";
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{content:"color-scheme:x";color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{content:"color-scheme:x";color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a{content:"color-scheme:x";color:light-dark(red,blue)}
```
