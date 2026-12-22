## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] hash[11,15|12,15]# right-curly-bracket[15,16] whitespace[16,17] comment[17,25|19,23|17,19]/* ident[25,26] left-curly-bracket[26,27] ident[27,28] colon[28,29] hash[29,33|30,33]# right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
  rules[1]: QualifiedRule[7,16] block[8,16]
    prelude: Ident[7,8] value="b"
    declarations: Declaration[9,15] name="y" name[9,10] value[11,15]
      value: Hash[11,15] value="f00" id name[12,15]
  rules[2]: QualifiedRule[25,34] block[26,34]
    prelude: Ident[25,26] value="c"
    declarations: Declaration[27,33] name="z" name[27,28] value[29,33]
      value: Hash[29,33] value="f00" id name[30,33]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}
b {
  y: #f00;
}
/*! k */
c {
  z: #f00;
}

```

## prints {"mode":"minify"}: code

```
a{x:1}b{y:red}/*! k */c{z:red}
```

## prints {"mode":"copy"}: code

```
a{x:1}
b{y:#f00}
/*! k */c{z:#f00}
```

## prints {"mode":"minify","content":"a{x:1}\nb{y:#f00}\n/*! k */c{z:#f00}","visit":{"types":["Hash","QualifiedRule"],"fields":["source"],"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{x:1}b{y:blue}/*! k */c{z:blue}
```

## prints {"mode":"minify","content":"a{x:1}\nb{y:#f00}\n/*! k */c{z:#f00}","visit":{"types":["Hash","QualifiedRule"],"fields":["source"],"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
QualifiedRule[0,6] source="a{x:1}"
/QualifiedRule
QualifiedRule[7,16] source="b{y:#f00}"
Hash[11,15] source="#f00" !replace
/QualifiedRule
QualifiedRule[25,34] source="c{z:#f00}"
Hash[29,33] source="#f00" !replace
/QualifiedRule
```
