## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,26|11,25] function[26,30|26,29] ident[30,35] right-parenthesis[35,36] right-parenthesis[36,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="color" name[4,9] value[11,37]
      value: Function[11,37] name="contrast-color" name[11,25]
        value: Function[26,36] name="var" name[26,29]
          value: Ident[30,35] value="--qux"
```

## prints {"mode":"beautify"}: code

```
a {
  color: contrast-color(var(--qux));
}

```

## prints {"mode":"minify"}: code

```
a{color:contrast-color(var(--qux))}
```

## prints {"mode":"copy"}: code

```
a { color: contrast-color(var(--qux)); }
```
