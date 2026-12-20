## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] ident[17,27] whitespace[27,28] ident[28,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer delim[37,38] number[38,41]integer whitespace[41,42] string[42,60|43,59] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,60] name="font" name[4,8] value[10,60]
      value[0]: Ident[10,16] value="italic"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,27] value="small-caps"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Ident[28,32] value="bold"
      value[5]: Whitespace[32,33] value=" "
      value[6]: Dimension[33,37] name="px" value=16 integer name[35,37] value[33,35]
      value[7]: Delim[37,38] value="/"
      value[8]: Number[38,41] value=500 integer value[38,41]
      value[9]: Whitespace[41,42] value=" "
      value[10]: String[42,60] value="cursive 100 font" value[43,59]
```

## prints {"mode":"beautify"}: code

```
a {
  font: italic small-caps bold 16px/500 "cursive 100 font";
}

```

## prints {"mode":"minify"}: code

```
a{font:italic small-caps 700 16px/500"cursive 100 font"}
```

## prints {"mode":"copy"}: code

```
a { font: italic small-caps bold 16px/500 "cursive 100 font"; }
```
