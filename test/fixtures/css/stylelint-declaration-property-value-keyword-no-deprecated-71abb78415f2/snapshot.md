## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] function[21,27|21,26] ident[27,37] comma[37,38] whitespace[38,39] ident[39,42] right-parenthesis[42,43] whitespace[43,44] ident[44,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="scrollbar-color" name[4,19] value[21,48]
      value[0]: Function[21,43] name="--foo" name[21,26]
        value[0]: Ident[27,37] value="background"
        value[1]: Comma[37,38] value=","
        value[2]: Whitespace[38,39] value=" "
        value[3]: Ident[39,42] value="bar"
      value[1]: Whitespace[43,44] value=" "
      value[2]: Ident[44,48] value="menu"
```

## prints {"mode":"beautify"}: code

```
a {
  scrollbar-color: --foo(background, bar) menu;
}

```

## prints {"mode":"minify"}: code

```
a{scrollbar-color:--foo(background,bar)menu}
```

## prints {"mode":"copy"}: code

```
a { scrollbar-color: --foo(background, bar) menu; }
```
