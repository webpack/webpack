## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,26] colon[26,27] whitespace[27,28] function[28,35|28,34] ident[35,40] whitespace[40,41] ident[41,47] right-parenthesis[47,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: AtRule[0,18] name="property" name[1,9] block[16,18]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
  rules[1]: QualifiedRule[19,51] block[21,51]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
    declarations: Declaration[23,48] name="top" name[23,26] value[28,48]
      value: Function[28,48] name="anchor" name[28,34]
        value[0]: Ident[35,40] value="--foo"
        value[1]: Whitespace[40,41] value=" "
        value[2]: Ident[41,47] value="bottom"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
}
a {
  top: anchor(--foo bottom);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{}a{top:anchor(--foo bottom)}
```

## prints {"mode":"copy"}: code

```
@property --foo {} a { top: anchor(--foo bottom); }
```
