## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,20] comma[20,21] whitespace[21,22] function[22,26|22,25] ident[26,31] comma[31,32] whitespace[32,33] function[33,37|33,36] ident[37,45] comma[45,46] whitespace[46,47] hash[47,51|48,51] right-parenthesis[51,52] right-parenthesis[52,53] right-parenthesis[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,54] name="color" name[4,9] value[11,54]
      value: Function[11,54] name="var" name[11,14]
        value[0]: Ident[15,20] value="--foo"
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Function[22,53] name="var" name[22,25]
          value[0]: Ident[26,31] value="--bar"
          value[1]: Comma[31,32] value=","
          value[2]: Whitespace[32,33] value=" "
          value[3]: Function[33,52] name="var" name[33,36]
            value[0]: Ident[37,45] value="--foobar"
            value[1]: Comma[45,46] value=","
            value[2]: Whitespace[46,47] value=" "
            value[3]: Hash[47,51] value="000" name[48,51]
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--foo, var(--bar, var(--foobar, #000)));
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--foo,var(--bar,var(--foobar,#000)))}
```

## prints {"mode":"copy"}: code

```
a { color: var(--foo, var(--bar, var(--foobar, #000))); }
```
