## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] ident[23,27] semicolon[27,28] ident[28,49] colon[49,50] ident[50,55] semicolon[55,56] ident[56,77] colon[77,78] hash[78,82|79,82] semicolon[82,83] ident[83,108] colon[108,109] percentage[109,112|109,111]integer right-curly-bracket[112,113] end=113
```

## parses: tree

```
Stylesheet[0,113]
  rules: QualifiedRule[0,113] block[1,113]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="text-decoration-line" name[2,22] value[23,27]
      value: Ident[23,27] value="none"
    declarations[1]: Declaration[28,55] name="text-decoration-style" name[28,49] value[50,55]
      value: Ident[50,55] value="solid"
    declarations[2]: Declaration[56,82] name="text-decoration-color" name[56,77] value[78,82]
      value: Hash[78,82] value="123" name[79,82]
    declarations[3]: Declaration[83,112] name="text-decoration-thickness" name[83,108] value[109,112]
      value: Percentage[109,112] value=10 integer value[109,111]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration-line: none;
  text-decoration-style: solid;
  text-decoration-color: #123;
  text-decoration-thickness: 10%;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:#123 10%}
```

## prints {"mode":"copy"}: code

```
a{text-decoration-line:none;text-decoration-style:solid;text-decoration-color:#123;text-decoration-thickness:10%}
```
