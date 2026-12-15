## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] comment[24,32|26,30|24,26]/* at-keyword[32,39|33,39] whitespace[39,40] string[40,47|41,46] semicolon[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,24] block[13,24]
    prelude: Ident[12,13] value="b"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
  rules[2]: AtRule[32,47] name="import" name[33,39]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: String[40,47] value="x.css" value[41,46]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  color: red;
} /*! c */
@import "x.css";

```

## prints {"mode":"minify"}: code

```
a,b{color:red}/*! c */@import "x.css";
```

## prints {"mode":"copy"}: code

```
a{color:red}b{color:red}/*! c */@import "x.css";
```
