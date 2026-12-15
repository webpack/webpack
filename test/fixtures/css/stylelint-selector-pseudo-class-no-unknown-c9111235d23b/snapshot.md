## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] ident[9,16] comma[16,17] whitespace[17,18] ident[18,25] comma[25,26] whitespace[26,27] ident[27,32] comma[32,33] whitespace[33,34] ident[34,37] right-parenthesis[37,38] whitespace[38,39] ident[39,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[42,45]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,38] name="matches" name[1,8]
      value[0]: Ident[9,16] value="section"
      value[1]: Comma[16,17] value=","
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,25] value="article"
      value[4]: Comma[25,26] value=","
      value[5]: Whitespace[26,27] value=" "
      value[6]: Ident[27,32] value="aside"
      value[7]: Comma[32,33] value=","
      value[8]: Whitespace[33,34] value=" "
      value[9]: Ident[34,37] value="nav"
    prelude[2]: Whitespace[38,39] value=" "
    prelude[3]: Ident[39,41] value="h1"
    prelude[4]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
:matches(section, article, aside, nav) h1 {
}

```

## prints {"mode":"copy"}: code

```
:matches(section, article, aside, nav) h1 { }
```
