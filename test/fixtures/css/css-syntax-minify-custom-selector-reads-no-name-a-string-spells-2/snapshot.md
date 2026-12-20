## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,23] whitespace[23,24] ident[24,26] semicolon[26,27] at-keyword[27,43|28,43] whitespace[43,44] colon[44,45] ident[45,50] whitespace[50,51] delim[51,52] ident[52,60] comma[60,61] left-square-bracket[61,62] ident[62,68] delim[68,69] string[69,83|70,82] right-square-bracket[83,84] semicolon[84,85] colon[85,86] ident[86,91] left-curly-bracket[91,92] ident[92,97] colon[97,98] ident[98,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules[0]: AtRule[0,26] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,23] value="--bar"
    prelude[3]: Whitespace[23,24] value=" "
    prelude[4]: Ident[24,26] value="h1"
  rules[1]: AtRule[27,84] name="custom-selector" name[28,43]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: Colon[44,45] value=":"
    prelude[2]: Ident[45,50] value="--foo"
    prelude[3]: Whitespace[50,51] value=" "
    prelude[4]: Delim[51,52] value="."
    prelude[5]: Ident[52,60] value="a:--bar"
    prelude[6]: Comma[60,61] value=","
    prelude[7]: SimpleBlock[61,84] value="["
      value[0]: Ident[62,68] value="data-z"
      value[1]: Delim[68,69] value="="
      value[2]: String[69,83] value="a\"b' :--bar" value[70,82]
  rules[2]: QualifiedRule[85,102] block[91,102]
    prelude[0]: Colon[85,86] value=":"
    prelude[1]: Ident[86,91] value="--foo"
    declarations: Declaration[92,101] name="color" name[92,97] value[98,101]
      value: Ident[98,101] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--bar h1;
@custom-selector :--foo .a\:--bar, [data-z="a\"b' :--bar"];
:--foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--bar h1;@custom-selector :--foo .a\:--bar,[data-z="a\"b' :--bar"];:--foo{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:is(.a\:--bar,[data-z="a\"b' :--bar"]){color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--bar h1;@custom-selector :--foo .a\:--bar,[data-z="a\"b' :--bar"];:--foo{color:red}
```
