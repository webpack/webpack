## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,22] semicolon[22,23] ident[23,41] colon[41,42] ident[42,45] semicolon[45,46] ident[46,65] colon[65,66] hash[66,70|67,70]# semicolon[70,71] ident[71,88] colon[88,89] ident[89,92] right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules: QualifiedRule[0,93] block[1,93]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="border-top-color" name[2,18] value[19,22]
      value: Ident[19,22] value="red"
    declarations[1]: Declaration[23,45] name="border-right-color" name[23,41] value[42,45]
      value: Ident[42,45] value="foo"
    declarations[2]: Declaration[46,70] name="border-bottom-color" name[46,65] value[66,70]
      value: Hash[66,70] value="fff" id name[67,70]
    declarations[3]: Declaration[71,92] name="border-left-color" name[71,88] value[89,92]
      value: Ident[89,92] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-color: red;
  border-right-color: foo;
  border-bottom-color: #fff;
  border-left-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{border-top-color:red;border-right-color:foo;border-bottom-color:#fff;border-left-color:red}
```

## prints {"mode":"copy"}: code

```
a{border-top-color:red;border-right-color:foo;border-bottom-color:#fff;border-left-color:red}
```
