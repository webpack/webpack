## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,24] colon[24,25] function[25,29|25,28] string[29,91|30,90] right-parenthesis[91,92] right-curly-bracket[92,93] ident[93,94] left-curly-bracket[94,95] ident[95,98] colon[98,99] number[99,100]integer right-curly-bracket[100,101] whitespace[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,93] block[13,93]
    prelude: Ident[12,13] value="b"
    declarations: Declaration[14,92] name="background" name[14,24] value[25,92]
      value: Function[25,92] name="url" name[25,28]
        value: String[29,91] value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" value[30,90]
  rules[2]: QualifiedRule[93,101] block[94,101]
    prelude: Ident[93,94] value="c"
    declarations: Declaration[95,100] name="top" name[95,98] value[99,100]
      value: Number[99,100] value=0 integer value[99,100]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  background: url(
    "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>"
  );
}
c {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}c{top:0}
```

## prints {"mode":"copy"}: code

```
a{color:red}b{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}c{top:0}

```
