## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,22] whitespace[22,23] percentage[23,25|23,24]integer whitespace[25,26] percentage[26,28|26,27]integer whitespace[28,29] percentage[29,31|29,30]integer whitespace[31,32] percentage[32,34|32,33]integer right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="color" name[4,9] value[11,35]
      value: Function[11,35] name="color" name[11,16]
        value[0]: Ident[17,22] value="--foo"
        value[1]: Whitespace[22,23] value=" "
        value[2]: Percentage[23,25] value=0 integer value[23,24]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Percentage[26,28] value=0 integer value[26,27]
        value[5]: Whitespace[28,29] value=" "
        value[6]: Percentage[29,31] value=0 integer value[29,30]
        value[7]: Whitespace[31,32] value=" "
        value[8]: Percentage[32,34] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(--foo 0% 0% 0% 0%);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(--foo 0% 0% 0% 0%)}
```

## prints {"mode":"copy"}: code

```
a { color: color(--foo 0% 0% 0% 0%); }
```
