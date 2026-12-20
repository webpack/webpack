## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] ident[26,35] comma[35,36] whitespace[36,37] function[37,41|37,40] ident[41,46] right-parenthesis[46,47] right-parenthesis[47,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="background-color" name[4,20] value[22,48]
      value: Function[22,48] name="var" name[22,25]
        value[0]: Ident[26,35] value="--foo-baz"
        value[1]: Comma[35,36] value=","
        value[2]: Whitespace[36,37] value=" "
        value[3]: Function[37,47] name="var" name[37,40]
          value: Ident[41,46] value="--qux"
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: var(--foo-baz, var(--qux));
}

```

## prints {"mode":"minify"}: code

```
a{background-color:var(--foo-baz,var(--qux))}
```

## prints {"mode":"copy"}: code

```
a { background-color: var(--foo-baz, var(--qux)); }
```
