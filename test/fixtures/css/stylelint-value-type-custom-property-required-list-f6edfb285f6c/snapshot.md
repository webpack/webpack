## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,32|16,31] dimension[32,37|32,34|34,37]integer comma[37,38] whitespace[38,39] ident[39,42] whitespace[42,43] percentage[43,45|43,44]integer comma[45,46] whitespace[46,47] ident[47,51] whitespace[51,52] percentage[52,56|52,55]integer right-parenthesis[56,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,57] name="background" name[4,14] value[16,57]
      value: Function[16,57] name="linear-gradient" name[16,31]
        value[0]: Dimension[32,37] name="deg" value=45 integer name[34,37] value[32,34]
        value[1]: Comma[37,38] value=","
        value[2]: Whitespace[38,39] value=" "
        value[3]: Ident[39,42] value="red"
        value[4]: Whitespace[42,43] value=" "
        value[5]: Percentage[43,45] value=0 integer value[43,44]
        value[6]: Comma[45,46] value=","
        value[7]: Whitespace[46,47] value=" "
        value[8]: Ident[47,51] value="blue"
        value[9]: Whitespace[51,52] value=" "
        value[10]: Percentage[52,56] value=100 integer value[52,55]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(45deg, red 0%, blue 100%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(45deg,red 0%,blue)}
```

## prints {"mode":"copy"}: code

```
a { background: linear-gradient(45deg, red 0%, blue 100%); }
```
