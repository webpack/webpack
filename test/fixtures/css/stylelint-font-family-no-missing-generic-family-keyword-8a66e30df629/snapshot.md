## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] number[17,20]integer whitespace[20,21] dimension[21,25|21,23|23,25]integer delim[25,26] dimension[26,30|26,28|28,30]integer whitespace[30,31] ident[31,36] comma[36,37] whitespace[37,38] string[38,46|39,45] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="FONT" name[4,8] value[10,46]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Number[17,20] value=300 integer value[17,20]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Dimension[21,25] name="px" value=16 integer name[23,25] value[21,23]
      value[5]: Delim[25,26] value="/"
      value[6]: Dimension[26,30] name="px" value=30 integer name[28,30] value[26,28]
      value[7]: Whitespace[30,31] value=" "
      value[8]: Ident[31,36] value="Arial"
      value[9]: Comma[36,37] value=","
      value[10]: Whitespace[37,38] value=" "
      value[11]: String[38,46] value=" Arial" value[39,45]
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    italic 300 16px/30px Arial,
    " Arial";
}

```

## prints {"mode":"minify"}: code

```
a{font:italic 300 16px/30px Arial," Arial"}
```

## prints {"mode":"copy"}: code

```
a { FONT: italic 300 16px/30px Arial, " Arial"; }
```
