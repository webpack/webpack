## tokenizes: tokens

```
left-curly-bracket[0,1] comment[1,5|3,3|1,3]/* ident[5,6] left-curly-bracket[6,7] ident[7,32] colon[32,33] ident[33,37] right-curly-bracket[37,38] right-curly-bracket[38,39] left-square-bracket[39,40] ident[40,41] delim[41,42] string[42,46|43,45] right-square-bracket[46,47] comma[47,48] left-curly-bracket[48,49] left-curly-bracket[49,50] ident[50,62] colon[62,63] ident[63,68] whitespace[68,69] ident[69,74] right-curly-bracket[74,75] right-curly-bracket[75,76] ident[76,77] left-curly-bracket[77,78] left-curly-bracket[78,79] ident[79,80] colon[80,81] ident[81,82] right-curly-bracket[82,83] right-curly-bracket[83,84] ident[84,85] left-curly-bracket[85,86] ident[86,87] comma[87,88] left-curly-bracket[88,89] ident[89,90] colon[90,91] ident[91,92] right-curly-bracket[92,93] right-curly-bracket[93,94] ident[94,95] left-curly-bracket[95,96] ident[96,97] left-curly-bracket[97,98] ident[98,99] colon[99,100] ident[100,101] right-curly-bracket[101,102] right-curly-bracket[102,103] end=103
```

## parses: tree

```
Stylesheet[0,103]
  rules[0]: QualifiedRule[0,39] block[0,39]
    rules: QualifiedRule[5,38] block[6,38]
      prelude: Ident[5,6] value="a"
      declarations: Declaration[7,37] name="overscroll-behavior-block" name[7,32] value[33,37]
        value: Ident[33,37] value="none"
  rules[1]: QualifiedRule[39,76] block[48,76]
    prelude[0]: SimpleBlock[39,47] value="["
      value[0]: Ident[40,41] value="a"
      value[1]: Delim[41,42] value="="
      value[2]: String[42,46] value="\"" value[43,45]
    prelude[1]: Comma[47,48] value=","
    rules: QualifiedRule[49,75] block[49,75]
      declarations: Declaration[50,74] name="border-style" name[50,62] value[63,74]
        value[0]: Ident[63,68] value="solid"
        value[1]: Whitespace[68,69] value=" "
        value[2]: Ident[69,74] value="ridge"
  rules[2]: QualifiedRule[76,84] block[77,84]
    prelude: Ident[76,77] value="x"
    rules: QualifiedRule[78,83] block[78,83]
      declarations: Declaration[79,82] name="b" name[79,80] value[81,82]
        value: Ident[81,82] value="c"
  rules[3]: QualifiedRule[84,94] block[85,94]
    prelude: Ident[84,85] value="x"
    rules: QualifiedRule[86,93] block[88,93]
      prelude[0]: Ident[86,87] value="y"
      prelude[1]: Comma[87,88] value=","
      declarations: Declaration[89,92] name="b" name[89,90] value[91,92]
        value: Ident[91,92] value="c"
  rules[4]: QualifiedRule[94,103] block[95,103]
    prelude: Ident[94,95] value="x"
    rules: QualifiedRule[96,102] block[97,102]
      prelude: Ident[96,97] value="a"
      declarations: Declaration[98,101] name="b" name[98,99] value[100,101]
        value: Ident[100,101] value="c"
```

## prints {"mode":"beautify"}: code

```
 {
  /**/
  a {
    overscroll-behavior-block: none;
  }
}
[a='"'], {
   {
    border-style: solid ridge;
  }
}
x {
   {
    b: c;
  }
}
x {
  y, {
    b: c;
  }
}
x {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
{a{overscroll-behavior-block:none}},[a='"']{{border-style:solid ridge}}x{{b:c}}x{,y{b:c}}x{a{b:c}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
x a{b:c}
```

## prints {"mode":"copy"}: code

```
{/**/a{overscroll-behavior-block:none}}[a="\""],{{border-style:solid ridge}}x{{b:c}}x{y,{b:c}}x{a{b:c}}
```
