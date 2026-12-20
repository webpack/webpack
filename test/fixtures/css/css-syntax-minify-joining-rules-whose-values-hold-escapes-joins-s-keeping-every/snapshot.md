## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] ident[10,13] whitespace[13,14] string[14,36|15,35] right-curly-bracket[36,37] delim[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,43] colon[43,44] number[44,45]integer right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,37] block[2,37]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,36] name="margin" name[3,9] value[10,36]
      value[0]: Ident[10,13] value="a\""
      value[1]: Whitespace[13,14] value=" "
      value[2]: String[14,36] value=";color:red}.b{x:1;y:" value[15,35]
  rules[1]: QualifiedRule[37,46] block[39,46]
    prelude[0]: Delim[37,38] value="."
    prelude[1]: Ident[38,39] value="a"
    declarations: Declaration[40,45] name="top" name[40,43] value[44,45]
      value: Number[44,45] value=0 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: a\" ";color:red}.b{x:1;y:";
}
.a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:a\"";color:red}.b{x:1;y:";top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":false}}: code

```
.a{margin:a\"";color:red}.b{x:1;y:";top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":true}}: code

```
.a{margin:a\"";color:red}.b{x:1;y:";top:0}
```

## prints {"mode":"copy"}: code

```
.a{margin:a\" ";color:red}.b{x:1;y:"}.a{top:0}
```
