## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,13|9,11|11,13]integer comma[13,14] string[14,20|15,19] whitespace[20,21] function[21,26|21,25] ident[26,27] right-parenthesis[27,28] comma[28,29] percentage[29,32|29,31]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="p" name[2,3] value[4,33]
      value: Function[4,33] name="test" name[4,8]
        value[0]: Dimension[9,13] name="px" value=10 integer name[11,13] value[9,11]
        value[1]: Comma[13,14] value=","
        value[2]: String[14,20] value="test" value[15,19]
        value[3]: Whitespace[20,21] value=" "
        value[4]: Function[21,28] name="test" name[21,25]
          value: Ident[26,27] value="x"
        value[5]: Comma[28,29] value=","
        value[6]: Percentage[29,32] value=89 integer value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  p: test(10px, "test" test(x), 89%);
}

```

## prints {"mode":"minify"}: code

```
a{p:test(10px,"test" test(x),89%)}
```

## prints {"mode":"copy"}: code

```
a{p:test(10px,'test' test(x),89%)}
```
