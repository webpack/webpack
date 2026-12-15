## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,20] colon[20,21] function[21,31|21,30] whitespace[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] comma[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer whitespace[41,42] right-parenthesis[42,43] right-parenthesis[43,44] left-curly-bracket[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,52] colon[52,53] ident[53,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="supports" name[1,9] block[44,58]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,44] value="("
      value[0]: Ident[11,20] value="transform"
      value[1]: Colon[20,21] value=":"
      value[2]: Function[21,43] name="translate" name[21,30]
        value[0]: Whitespace[31,32] value=" "
        value[1]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
        value[2]: Whitespace[35,36] value=" "
        value[3]: Comma[36,37] value=","
        value[4]: Whitespace[37,38] value=" "
        value[5]: Dimension[38,41] name="px" value=2 integer name[39,41] value[38,39]
        value[6]: Whitespace[41,42] value=" "
    rules: QualifiedRule[45,57] block[46,57]
      prelude: Ident[45,46] value="a"
      declarations: Declaration[47,56] name="color" name[47,52] value[53,56]
        value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (transform: translate( 1px , 2px )) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(transform:translate(1px,2px)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (transform:translate( 1px , 2px )){a{color:red}}
```
