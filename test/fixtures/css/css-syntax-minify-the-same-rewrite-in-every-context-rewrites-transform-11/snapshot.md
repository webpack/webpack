## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,26] colon[26,27] function[27,39|27,38] dimension[39,42|39,40|40,42]integer comma[42,43] number[43,44]integer comma[44,45] function[45,50|45,49] percentage[50,52|50,51]integer whitespace[52,53] delim[53,54] whitespace[54,55] dimension[55,58|55,56|56,58]integer right-parenthesis[58,59] right-parenthesis[59,60] right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: AtRule[0,62] name="scope" name[1,6] block[13,62]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,61] block[16,61]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,60] name="transform" name[17,26] value[27,60]
        value: Function[27,60] name="translate3d" name[27,38]
          value[0]: Dimension[39,42] name="px" value=1 integer name[40,42] value[39,40]
          value[1]: Comma[42,43] value=","
          value[2]: Number[43,44] value=0 integer value[43,44]
          value[3]: Comma[44,45] value=","
          value[4]: Function[45,59] name="calc" name[45,49]
            value[0]: Percentage[50,52] value=0 integer value[50,51]
            value[1]: Whitespace[52,53] value=" "
            value[2]: Delim[53,54] value="+"
            value[3]: Whitespace[54,55] value=" "
            value[4]: Dimension[55,58] name="px" value=2 integer name[56,58] value[55,56]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    transform: translate3d(1px, 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```
