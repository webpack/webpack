## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,16|13,15] function[16,22|16,21] ident[22,27] whitespace[27,28] delim[28,29] delim[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer right-parenthesis[34,35] colon[35,36] whitespace[36,37] ident[37,40] semicolon[40,41] whitespace[41,42] ident[42,46] colon[46,47] whitespace[47,48] ident[48,53] right-parenthesis[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,54] name="--color" name[4,11] value[13,54]
      value: Function[13,54] name="if" name[13,15]
        value[0]: Function[16,35] name="media" name[16,21]
          value[0]: Ident[22,27] value="width"
          value[1]: Whitespace[27,28] value=" "
          value[2]: Delim[28,29] value=">"
          value[3]: Delim[29,30] value="="
          value[4]: Whitespace[30,31] value=" "
          value[5]: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
        value[1]: Colon[35,36] value=":"
        value[2]: Whitespace[36,37] value=" "
        value[3]: Ident[37,40] value="red"
        value[4]: Semicolon[40,41] value=";"
        value[5]: Whitespace[41,42] value=" "
        value[6]: Ident[42,46] value="else"
        value[7]: Colon[46,47] value=":"
        value[8]: Whitespace[47,48] value=" "
        value[9]: Ident[48,53] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  --color: if(media(width >= 1px): red; else: green);
}

```

## prints {"mode":"minify"}: code

```
a{--color:if(media(width >= 1px): red; else: green)}
```

## prints {"mode":"copy"}: code

```
a { --color: if(media(width >= 1px): red; else: green); }
```
