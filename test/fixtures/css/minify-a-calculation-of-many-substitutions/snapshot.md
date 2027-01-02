## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,17|12,16] function[17,21|17,20] ident[21,24] right-parenthesis[24,25] whitespace[25,26] delim[26,27] whitespace[27,28] function[28,32|28,31] ident[32,33] right-parenthesis[33,34] whitespace[34,35] delim[35,36] whitespace[36,37] function[37,41|37,40] ident[41,44] right-parenthesis[44,45] whitespace[45,46] delim[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer right-parenthesis[51,52] semicolon[52,53] whitespace[53,54] ident[54,60] colon[60,61] whitespace[61,62] function[62,66|62,65] function[66,70|66,69] ident[70,73] right-parenthesis[73,74] comma[74,75] whitespace[75,76] function[76,81|76,80] function[81,85|81,84] ident[85,88] right-parenthesis[88,89] whitespace[89,90] delim[90,91] whitespace[91,92] number[92,93]integer right-parenthesis[93,94] right-parenthesis[94,95] whitespace[95,96] right-curly-bracket[96,97] whitespace[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: QualifiedRule[0,97] block[3,97]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[5,52] name="width" name[5,10] value[12,52]
      value: Function[12,52] name="calc" name[12,16]
        value[0]: Function[17,25] name="var" name[17,20]
          value: Ident[21,24] value="--a"
        value[1]: Whitespace[25,26] value=" "
        value[2]: Delim[26,27] value="+"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Function[28,34] name="env" name[28,31]
          value: Ident[32,33] value="b"
        value[5]: Whitespace[34,35] value=" "
        value[6]: Delim[35,36] value="+"
        value[7]: Whitespace[36,37] value=" "
        value[8]: Function[37,45] name="var" name[37,40]
          value: Ident[41,44] value="--c"
        value[9]: Whitespace[45,46] value=" "
        value[10]: Delim[46,47] value="+"
        value[11]: Whitespace[47,48] value=" "
        value[12]: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
    declarations[1]: Declaration[54,96] name="height" name[54,60] value[62,95]
      value: Function[62,95] name="max" name[62,65]
        value[0]: Function[66,74] name="var" name[66,69]
          value: Ident[70,73] value="--a"
        value[1]: Comma[74,75] value=","
        value[2]: Whitespace[75,76] value=" "
        value[3]: Function[76,94] name="calc" name[76,80]
          value[0]: Function[81,89] name="var" name[81,84]
            value: Ident[85,88] value="--b"
          value[1]: Whitespace[89,90] value=" "
          value[2]: Delim[90,91] value="*"
          value[3]: Whitespace[91,92] value=" "
          value[4]: Number[92,93] value=2 integer value[92,93]
```

## prints {"mode":"beautify"}: code

```
.a {
  width: calc(var(--a) + env(b) + var(--c) + 1px);
  height: max(var(--a), calc(var(--b) * 2));
}

```

## prints {"mode":"minify"}: code

```
.a{width:calc(var(--a) + env(b) + var(--c) + 1px);height:max(var(--a),(var(--b)*2))}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{width:calc(var(--a) + env(b) + var(--c) + 1px);height:max(var(--a),(var(--b)*2))}
```

## prints {"mode":"copy"}: code

```
.a { width: calc(var(--a) + env(b) + var(--c) + 1px); height: max(var(--a), calc(var(--b) * 2)) }

```
