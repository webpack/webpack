## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] ident[29,39] colon[39,40] whitespace[40,41] function[41,57|41,56] dimension[57,62|57,59|59,62]integer comma[62,63] whitespace[63,64] function[64,68|64,67] ident[68,73] right-parenthesis[73,74] whitespace[74,75] percentage[75,77|75,76]integer comma[77,78] whitespace[78,79] function[79,83|79,82] ident[83,88] right-parenthesis[88,89] whitespace[89,90] percentage[90,94|90,93]integer right-parenthesis[94,95] semicolon[95,96] whitespace[96,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: QualifiedRule[0,98] block[2,98]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
    declarations[1]: Declaration[16,27] name="--bar" name[16,21] value[23,27]
      value: Ident[23,27] value="blue"
    declarations[2]: Declaration[29,95] name="background" name[29,39] value[41,95]
      value: Function[41,95] name="linear-gradient" name[41,56]
        value[0]: Dimension[57,62] name="deg" value=45 integer name[59,62] value[57,59]
        value[1]: Comma[62,63] value=","
        value[2]: Whitespace[63,64] value=" "
        value[3]: Function[64,74] name="var" name[64,67]
          value: Ident[68,73] value="--foo"
        value[4]: Whitespace[74,75] value=" "
        value[5]: Percentage[75,77] value=0 integer value[75,76]
        value[6]: Comma[77,78] value=","
        value[7]: Whitespace[78,79] value=" "
        value[8]: Function[79,89] name="var" name[79,82]
          value: Ident[83,88] value="--bar"
        value[9]: Whitespace[89,90] value=" "
        value[10]: Percentage[90,94] value=100 integer value[90,93]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
  --bar: blue;
  background: linear-gradient(45deg, var(--foo) 0%, var(--bar) 100%);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;--bar:blue;background:linear-gradient(45deg,var(--foo) 0%,var(--bar) 100%)}
```

## prints {"mode":"copy"}: code

```
a { --foo: red; --bar: blue; background: linear-gradient(45deg, var(--foo) 0%, var(--bar) 100%); }
```
