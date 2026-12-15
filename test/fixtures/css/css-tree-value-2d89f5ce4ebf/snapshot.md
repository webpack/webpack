## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,12|4,11] whitespace[12,14] comment[14,19|16,17|14,16]/* whitespace[19,21] hash[21,25|22,25]# whitespace[25,27] comment[27,32|29,30|27,29]/* whitespace[32,34] right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="p" name[2,3] value[4,35]
      value: Function[4,35] name="element" name[4,11]
        value[0]: Whitespace[12,14] value="  "
        value[1]: Whitespace[19,21] value="  "
        value[2]: Hash[21,25] value="foo" id name[22,25]
        value[3]: Whitespace[25,27] value="  "
        value[4]: Whitespace[32,34] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  p: element(/*1*/ #foo /*2*/);
}

```

## prints {"mode":"minify"}: code

```
a{p:element(#foo)}
```

## prints {"mode":"copy"}: code

```
a{p:element(  /*1*/  #foo  /*2*/  )}
```
