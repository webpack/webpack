## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] ident[26,36] right-parenthesis[36,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="background-color" name[4,20] value[22,37]
      value: Function[22,37] name="var" name[22,25]
        value: Ident[26,36] value="--bg-color"
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: var(--bg-color);
}

```

## prints {"mode":"minify"}: code

```
a{background-color:var(--bg-color)}
```

## prints {"mode":"copy"}: code

```
a { background-color: var(--bg-color); }
```
