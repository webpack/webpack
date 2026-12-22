## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,5] colon[5,6] ident[6,7] right-curly-bracket[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] ident[12,13] right-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,8] block[3,8]
      prelude: Ident[2,3] value="b"
      declarations: Declaration[4,7] name="c" name[4,5] value[6,7]
        value: Ident[6,7] value="d"
    rules[1]: QualifiedRule[8,14] block[9,14]
      prelude: Ident[8,9] value="e"
      declarations: Declaration[10,13] name="f" name[10,11] value[12,13]
        value: Ident[12,13] value="g"
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    c: d;
  }
  e {
    f: g;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{c:d}e{f:g}}
```

## prints {"mode":"copy"}: code

```
a{b{c:d}e{f:g}}
```

## prints {"visit":{"types":["Ident","Declaration","QualifiedRule"],"fields":["source"],"at":[{"type":"QualifiedRule","on":"exit","source":"e{f:g}","do":"insert","args":[{"Field":"declarations"},"x:y",{"node":"parent rules"}]},{"type":"QualifiedRule","on":"exit","source":"e{f:g}","do":"insert","args":[{"Field":"value"},"z",{"node":"parent rules declarations"}]}]}}: visits

```
QualifiedRule[0,15] source="a{b{c:d}e{f:g}}"
Ident[0,1] source="a"
/Ident
QualifiedRule[2,8] source="b{c:d}"
Ident[2,3] source="b"
/Ident
Declaration[4,7] source="c:d"
Ident[6,7] source="d"
/Ident
/Declaration
/QualifiedRule
QualifiedRule[8,14] source="e{f:g}"
Ident[8,9] source="e"
/Ident
Declaration[10,13] source="f:g"
Ident[12,13] source="g"
/Ident
/Declaration
Declaration[15,18] source="x:y"
Ident[17,18] source="y"
/Ident
/Declaration
Ident[18,19] source="z"
/Ident
/QualifiedRule !insert !insert
/QualifiedRule
```
