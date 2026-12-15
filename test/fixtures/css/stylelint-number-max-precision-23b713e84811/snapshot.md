## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,19]number right-parenthesis[19,20] whitespace[20,21] function[21,36|21,35] percentage[36,41|36,40]number right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="color" name[4,9] value[11,42]
      value[0]: Function[11,20] name="two" name[11,14]
        value: Number[15,19] value=2.22 value[15,19]
      value[1]: Whitespace[20,21] value=" "
      value[2]: Function[21,42] name="two-percentage" name[21,35]
        value: Percentage[36,41] value=2.22 value[36,40]
```

## prints {"mode":"beautify"}: code

```
a {
  color: two(2.22) two-percentage(2.22%);
}

```

## prints {"mode":"minify"}: code

```
a{color:two(2.22)two-percentage(2.22%)}
```

## prints {"mode":"copy"}: code

```
a { color: two(2.22) two-percentage(2.22%); }
```
