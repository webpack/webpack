## tokenizes: tokens

```
length 622137, sha256 34d7c69c2d58fa74
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,17] delim[17,18] ident[18,20] colon[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,
…
69,74072] semicolon[74072,74073] ident[74073,74079] colon[74079,74080] dimension[74080,74086|74080,74084|74084,74086]integer right-curly-bracket[74086,74087] right-curly-bracket[74087,74088] end=74088
```

## parses: tree

```
length 1252578, sha256 5f9d14709194212a
Stylesheet[0,74088]
  rules: AtRule[0,74088] name="media" name[1,6] block[13,74088]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,
…
    declarations[1]: Declaration[74073,74086] name="margin" name[74073,74079] value[74080,74086]
        value: Dimension[74080,74086] name="px" value=1800 integer name[74084,74086] value[74080,74084]
```

## prints {"mode":"beautify"}: code

```
length 113691, sha256 763482df92d29d07
@media screen {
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
  .c3 > d3:hover
…
 }
  .c1797 > d1797:hover {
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

```

## prints {"mode":"minify"}: code

```
length 74088, sha256 5e5810c55cb67e8b
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
er{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}
```

## prints {"mode":"copy"}: code

```
length 74088, sha256 5e5810c55cb67e8b
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
er{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}
```

## prints {"visit":{"types":["AtRule"],"exit":false,"at":[{"type":"AtRule","do":"skipChildren"}]}}: visits

```
AtRule[0,6] !skipChildren
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 74088, sha256 5e5810c55cb67e8b
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
er{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 619484, sha256 18eb59137f899160
AtRule[0,6] index=0 rangeOf:block=[13,6] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[14,48] index=0 rangeOf:block=[26,48] fieldCount:declarations=2 fieldCount:rules=0
Declaration[27,36]
…
lock=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Declaration[74073,74086] index=1 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/AtRule
```
