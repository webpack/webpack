## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,27] colon[27,28] function[28,40|28,39] function[40,45|40,44] percentage[45,47|45,46]integer whitespace[47,48] delim[48,49] whitespace[49,50] dimension[50,53|50,51|51,53]integer right-parenthesis[53,54] comma[54,55] number[55,56]integer comma[56,57] function[57,62|57,61] percentage[62,64|62,63]integer whitespace[64,65] delim[65,66] whitespace[66,67] dimension[67,70|67,68|68,70]integer right-parenthesis[70,71] right-parenthesis[71,72] right-curly-bracket[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: AtRule[0,74] name="scope" name[1,6] block[14,74]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,73] block[17,73]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations: Declaration[18,72] name="transform" name[18,27] value[28,72]
        value: Function[28,72] name="translate3d" name[28,39]
          value[0]: Function[40,54] name="calc" name[40,44]
            value[0]: Percentage[45,47] value=0 integer value[45,46]
            value[1]: Whitespace[47,48] value=" "
            value[2]: Delim[48,49] value="+"
            value[3]: Whitespace[49,50] value=" "
            value[4]: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
          value[1]: Comma[54,55] value=","
          value[2]: Number[55,56] value=0 integer value[55,56]
          value[3]: Comma[56,57] value=","
          value[4]: Function[57,71] name="calc" name[57,61]
            value[0]: Percentage[62,64] value=0 integer value[62,63]
            value[1]: Whitespace[64,65] value=" "
            value[2]: Delim[65,66] value="+"
            value[3]: Whitespace[66,67] value=" "
            value[4]: Dimension[67,70] name="px" value=2 integer name[68,70] value[67,68]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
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
@scope (.card){.a{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}}
```
