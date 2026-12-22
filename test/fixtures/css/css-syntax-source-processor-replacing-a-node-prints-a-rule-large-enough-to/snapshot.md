## tokenizes: tokens

```
length 622196, sha256 104a3bfa34123ed0
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,5] delim[5,6] ident[6,8] colon[8,9] ident[9,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] semicolon[24,25] ident[25,31] col
…
ket[74074,74075] right-curly-bracket[74075,74076] ident[74076,74077] left-curly-bracket[74077,74078] ident[74078,74083] colon[74083,74084] ident[74084,74087] right-curly-bracket[74087,74088] end=74088
```

## parses: tree

```
length 1252704, sha256 8d6def8a59dd1f57
Stylesheet[0,74088]
  rules[0]: QualifiedRule[0,74076] block[1,74076]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,36] block[14,36]
      prelude[0]: Delim[2,3] value="."
      prel
…
8] block[74077,74088]
    prelude: Ident[74076,74077] value="b"
    declarations: Declaration[74078,74087] name="color" name[74078,74083] value[74084,74087]
      value: Ident[74084,74087] value="red"
```

## prints {"mode":"beautify"}: code

```
length 113699, sha256 01635f8598a27c75
a {
  .c0 > d0:hover {
    color: red;
    margin: 1px;
  }
  .c1 > d1:hover {
    color: red;
    margin: 2px;
  }
  .c2 > d2:hover {
    color: red;
    margin: 3px;
  }
  .c3 > d3:hover {
    color
…
hover {
    color: red;
    margin: 1798px;
  }
  .c1798 > d1798:hover {
    color: red;
    margin: 1799px;
  }
  .c1799 > d1799:hover {
    color: red;
    margin: 1800px;
  }
}
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
length 74088, sha256 97f26e913d429d36
a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:red;margi
…
;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}b{color:red}
```

## prints {"mode":"copy"}: code

```
length 74088, sha256 97f26e913d429d36
a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:red;margi
…
;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}b{color:red}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"replace","with":"z{q:1}"}]}}: code

```
length 74082, sha256 84bcfa84de92c118
a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:red;margi
…
or:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}z{q:1}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"replace","with":"z{q:1}"}]}}: visits

```
length 309248, sha256 19fea706c334c7dd
QualifiedRule[0,0] !replace: css syntax: path.replaceWith() edits only a tree a SourceProcessor run walks, and not a block of over 16384 nodes, walked as it parses
QualifiedRule[2,36] !replace: css sy
…
e: css syntax: path.replaceWith() edits only a tree a SourceProcessor run walks, and not a block of over 16384 nodes, walked as it parses
QualifiedRule[74076,74088] !replace
QualifiedRule[74088,74094]
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","on":"exit","source":"a{.c0>d0:hover{color:red;margin:","do":"replace","with":"z{q:1}"}]}}: code

```
length 74088, sha256 97f26e913d429d36
a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:red;margi
…
;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}b{color:red}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","on":"exit","source":"a{.c0>d0:hover{color:red;margin:","do":"replace","with":"z{q:1}"}]}}: visits

```
length 48227, sha256 0db8229a8b36aca0
QualifiedRule[0,0]
QualifiedRule[2,36]
QualifiedRule[36,70]
QualifiedRule[70,104]
QualifiedRule[104,138]
QualifiedRule[138,172]
QualifiedRule[172,206]
QualifiedRule[206,240]
QualifiedRule[240,274]
Qua
…
[74032,74075]
/QualifiedRule !replace: css syntax: path.replaceWith() edits only a tree a SourceProcessor run walks, and not a block of over 16384 nodes, walked as it parses
QualifiedRule[74076,74088]
```
