## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,16] colon[16,17] ident[17,18] whitespace[18,19] left-parenthesis[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] right-parenthesis[22,23] semicolon[23,24] ident[24,25] colon[25,26] ident[26,27] right-curly-bracket[27,28] whitespace[28,29] left-curly-bracket[29,30] ident[30,45] colon[45,46] ident[46,47] whitespace[47,48] left-square-bracket[48,49] left-curly-bracket[49,50] right-curly-bracket[50,51] right-square-bracket[51,52] right-curly-bracket[52,53] whitespace[53,54] left-curly-bracket[54,55] ident[55,70] colon[70,71] ident[71,72] whitespace[72,73] function[73,75|73,74] left-curly-bracket[75,76] right-curly-bracket[76,77] right-parenthesis[77,78] right-curly-bracket[78,79] whitespace[79,80] left-curly-bracket[80,81] ident[81,96] colon[96,97] ident[97,98] whitespace[98,99] left-parenthesis[99,100] left-curly-bracket[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules[0]: QualifiedRule[0,28] block[0,28]
    declarations[0]: Declaration[1,23] name="shape-rendering" name[1,16] value[17,23]
      value[0]: Ident[17,18] value="S"
      value[1]: Whitespace[18,19] value=" "
      value[2]: SimpleBlock[19,23] value="("
        value: SimpleBlock[20,22] value="{"
    declarations[1]: Declaration[24,27] name="a" name[24,25] value[26,27]
      value: Ident[26,27] value="b"
  rules[1]: QualifiedRule[29,53] block[29,53]
    declarations: Declaration[30,52] name="shape-rendering" name[30,45] value[46,52]
      value[0]: Ident[46,47] value="S"
      value[1]: Whitespace[47,48] value=" "
      value[2]: SimpleBlock[48,52] value="["
        value: SimpleBlock[49,51] value="{"
  rules[2]: QualifiedRule[54,79] block[54,79]
    declarations: Declaration[55,78] name="shape-rendering" name[55,70] value[71,78]
      value[0]: Ident[71,72] value="S"
      value[1]: Whitespace[72,73] value=" "
      value[2]: Function[73,78] name="a" name[73,74]
        value: SimpleBlock[75,77] value="{"
  rules[3]: QualifiedRule[80,101] block[80,101]
    declarations: Declaration[81,101] name="shape-rendering" name[81,96] value[97,101]
      value[0]: Ident[97,98] value="S"
      value[1]: Whitespace[98,99] value=" "
      value[2]: SimpleBlock[99,101] value="("
        value: SimpleBlock[100,101] value="{"
```

## prints {"mode":"beautify"}: code

```
 {
  shape-rendering: S ({});
  a: b;
}
 {
  shape-rendering: S [{}];
}
 {
  shape-rendering: S a({});
}
 {
  shape-rendering: S ({});
}

```

## prints {"mode":"minify"}: code

```
{shape-rendering:S ({});a:b}{shape-rendering:S[{}]}{shape-rendering:S a({})}{shape-rendering:S ({})}
```

## prints {"mode":"copy"}: code

```
{shape-rendering:S ({});a:b}
{shape-rendering:S [{}]}
{shape-rendering:S a({})}
{shape-rendering:S ({
```
