## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,9] right-parenthesis[9,10] comma[10,11] whitespace[11,12] hash[12,16|13,16]# whitespace[16,17] delim[17,18] whitespace[18,19] colon[19,20] function[20,28|20,27] ident[28,30] comma[30,31] whitespace[31,32] ident[32,34] right-parenthesis[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[35,46]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,10] name="not" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,9] value="foo"
    prelude[2]: Comma[10,11] value=","
    prelude[3]: Whitespace[11,12] value="\n"
    prelude[4]: Hash[12,16] value="foo" id name[13,16]
    prelude[5]: Whitespace[16,17] value=" "
    prelude[6]: Delim[17,18] value=">"
    prelude[7]: Whitespace[18,19] value=" "
    prelude[8]: Colon[19,20] value=":"
    prelude[9]: Function[20,35] name="matches" name[20,27]
      value[0]: Ident[28,30] value="ol"
      value[1]: Comma[30,31] value=","
      value[2]: Whitespace[31,32] value=" "
      value[3]: Ident[32,34] value="ul"
    declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
      value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(.foo),
#foo > :matches(ol, ul) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#foo>:matches(ol,ul),:not(.foo){color:red}
```

## prints {"mode":"copy"}: code

```
:not(.foo),
#foo > :matches(ol, ul){color:red}
```
