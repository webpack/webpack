## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] percentage[15,21|15,20]number whitespace[21,22] number[22,27]number whitespace[27,28] dimension[28,33|28,30|30,33]integer comment[33,44|35,42|33,35]/* right-parenthesis[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="color" name[4,9] value[11,45]
      value: Function[11,45] name="lch" name[11,14]
        value[0]: Percentage[15,21] value=56.29 value[15,20]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Number[22,27] value=19.86 value[22,27]
        value[3]: Whitespace[27,28] value=" "
        value[4]: Dimension[28,33] name="deg" value=10 integer name[30,33] value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(56.29% 19.86 10deg /*comment*/);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(56.29% 19.86 10deg)}
```

## prints {"mode":"copy"}: code

```
a { color: lch(56.29% 19.86 10deg/*comment*/) }
```
