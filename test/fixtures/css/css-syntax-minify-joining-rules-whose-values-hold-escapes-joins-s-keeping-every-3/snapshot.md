## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] url[10,19|14,18] whitespace[19,20] string[20,42|21,41] right-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,43] block[2,43]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,42] name="margin" name[3,9] value[10,42]
      value[0]: Url[10,19] value="a\"b" value[14,18]
      value[1]: Whitespace[19,20] value=" "
      value[2]: String[20,42] value=";color:red}.b{x:1;y:" value[21,41]
  rules[1]: QualifiedRule[43,52] block[45,52]
    prelude[0]: Delim[43,44] value="."
    prelude[1]: Ident[44,45] value="a"
    declarations: Declaration[46,51] name="top" name[46,49] value[50,51]
      value: Number[50,51] value=0 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: url(a\"b) ";color:red}.b{x:1;y:";
}
.a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:url(a\"b)";color:red}.b{x:1;y:";top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":false}}: code

```
.a{margin:url(a\"b)";color:red}.b{x:1;y:";top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":true}}: code

```
.a{margin:url(a\"b)";color:red}.b{x:1;y:";top:0}
```

## prints {"mode":"copy"}: code

```
.a{margin:url(a\"b) ";color:red}.b{x:1;y:"}.a{top:0}
```
