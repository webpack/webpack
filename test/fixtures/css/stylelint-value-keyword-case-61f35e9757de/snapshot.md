## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] string[13,16|14,15] whitespace[16,17] function[17,25|17,24] ident[25,37] right-parenthesis[37,38] whitespace[38,39] string[39,42|40,41] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="content" name[4,11] value[13,42]
      value[0]: String[13,16] value="[" value[14,15]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Function[17,38] name="counter" name[17,24]
        value: Ident[25,37] value="COUNTER-NAME"
      value[3]: Whitespace[38,39] value=" "
      value[4]: String[39,42] value="]" value[40,41]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "[" counter(COUNTER-NAME) "]";
}

```

## prints {"mode":"minify"}: code

```
a{content:"["counter(COUNTER-NAME)"]"}
```

## prints {"mode":"copy"}: code

```
a { content: '[' counter(COUNTER-NAME) ']'; }
```
