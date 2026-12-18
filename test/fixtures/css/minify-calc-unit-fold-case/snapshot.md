## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,15|13,14|14,15]integer whitespace[15,16] delim[16,17] whitespace[17,18] dimension[18,20|18,19|19,20]integer right-parenthesis[20,21] semicolon[21,22] ident[22,28] colon[28,29] function[29,34|29,33] dimension[34,36|34,35|35,36]integer whitespace[36,37] delim[37,38] whitespace[38,39] number[39,40]integer right-parenthesis[40,41] right-curly-bracket[41,42] whitespace[42,43] at-keyword[43,53|44,53] whitespace[53,54] function[54,60|54,59] ident[60,67] colon[67,68] whitespace[68,69] ident[69,72] right-parenthesis[72,73] left-curly-bracket[73,74] ident[74,75] left-curly-bracket[75,76] ident[76,77] colon[77,78] ident[78,79] right-curly-bracket[79,80] right-curly-bracket[80,81] whitespace[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules[0]: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="width" name[2,7] value[8,21]
      value: Function[8,21] name="calc" name[8,12]
        value[0]: Dimension[13,15] name="q" value=1 integer name[14,15] value[13,14]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Delim[16,17] value="+"
        value[3]: Whitespace[17,18] value=" "
        value[4]: Dimension[18,20] name="q" value=1 integer name[19,20] value[18,19]
    declarations[1]: Declaration[22,41] name="height" name[22,28] value[29,41]
      value: Function[29,41] name="calc" name[29,33]
        value[0]: Dimension[34,36] name="Q" value=2 integer name[35,36] value[34,35]
        value[1]: Whitespace[36,37] value=" "
        value[2]: Delim[37,38] value="*"
        value[3]: Whitespace[38,39] value=" "
        value[4]: Number[39,40] value=2 integer value[39,40]
  rules[1]: AtRule[43,81] name="container" name[44,53] block[73,81]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Function[54,73] name="STYLE" name[54,59]
      value[0]: Ident[60,67] value="--Theme"
      value[1]: Colon[67,68] value=":"
      value[2]: Whitespace[68,69] value=" "
      value[3]: Ident[69,72] value="RED"
    rules: QualifiedRule[74,80] block[75,80]
      prelude: Ident[74,75] value="a"
      declarations: Declaration[76,79] name="b" name[76,77] value[78,79]
        value: Ident[78,79] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1Q + 1Q);
  height: calc(2Q * 2);
}
@container style(--Theme: RED) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
a{width:2Q;height:4Q}@container style(--Theme: RED){a{b:c}}
```

## prints {"mode":"minify","transforms":{"foldCase":false}}: code

```
a{width:2q;height:4q}@container STYLE(--Theme: RED){a{b:c}}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1q + 1q);height:calc(2Q * 2)}
@container STYLE(--Theme: RED){a{b:c}}

```
