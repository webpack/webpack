## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,3] ident[3,13] delim[13,14] delim[14,15] string[15,20|16,19] whitespace[20,21] right-square-bracket[21,22] whitespace[22,26] left-curly-bracket[26,27] whitespace[27,30] ident[30,35] colon[35,36] ident[36,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] whitespace[43,45] left-square-bracket[45,46] whitespace[46,47] ident[47,52] delim[52,53] delim[53,54] string[54,60|55,59] whitespace[60,61] right-square-bracket[61,62] left-curly-bracket[62,63] whitespace[63,66] ident[66,71] colon[71,72] whitespace[72,73] ident[73,79] right-curly-bracket[79,80] whitespace[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules[0]: QualifiedRule[0,43] block[26,43]
    prelude[0]: SimpleBlock[0,22] value="["
      value[0]: Whitespace[1,3] value="  "
      value[1]: Ident[3,13] value="data-sizes"
      value[2]: Delim[13,14] value="~"
      value[3]: Delim[14,15] value="="
      value[4]: String[15,20] value="m:0" value[16,19]
      value[5]: Whitespace[20,21] value=" "
    prelude[1]: Whitespace[22,26] value="    "
    declarations: Declaration[30,40] name="color" name[30,35] value[36,40]
      value: Ident[36,40] value="pink"
  rules[1]: QualifiedRule[45,80] block[62,80]
    prelude: SimpleBlock[45,62] value="["
      value[0]: Whitespace[46,47] value=" "
      value[1]: Ident[47,52] value="class"
      value[2]: Delim[52,53] value="*"
      value[3]: Delim[53,54] value="="
      value[4]: String[54,60] value="test" value[55,59]
      value[5]: Whitespace[60,61] value=" "
    declarations: Declaration[66,79] name="color" name[66,71] value[73,79]
      value: Ident[73,79] value="silver"
```

## prints {"mode":"beautify"}: code

```
[data-sizes~="m:0"] {
  color: pink;
}

[class*="test"] {
  color: silver;
}

```

## prints {"mode":"minify"}: code

```
[data-sizes~="m:0"]{color:pink}[class*=test]{color:silver}
```

## prints {"mode":"copy"}: code

```
[  data-sizes~="m:0" ]    {
  color:pink;
}

[ class*="test" ]{
  color: silver}

```
