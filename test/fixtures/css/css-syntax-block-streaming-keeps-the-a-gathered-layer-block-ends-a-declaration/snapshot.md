## tokenizes: tokens

```
length 622200, sha256 17672afd80ea0546
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,12] delim[12,13] ident[13,15] colon[15,16] ident[16,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] 
…
[74075,74081|74075,74079|74079,74081]integer right-curly-bracket[74081,74082] ident[74082,74083] colon[74083,74084] ident[74084,74085] semicolon[74085,74086] right-curly-bracket[74086,74087] end=74087
```

## parses: tree

```
length 1252688, sha256 ae2a64d33665b743
Stylesheet[0,74087]
  rules: AtRule[0,74087] name="layer" name[1,6] block[8,74087]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,43] bloc
…
81] name="px" value=1800 integer name[74079,74081] value[74075,74079]
    declarations: Declaration[74082,74085] name="x" name[74082,74083] value[74084,74085]
      value: Ident[74084,74085] value="i"
```

## prints {"mode":"beautify"}: code

```
length 113694, sha256 cad3566e48322206
@layer a {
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
  
…
797 > d1797:hover {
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
  x: i;
}

```

## prints {"mode":"minify"}: code

```
length 74086, sha256 9667852ccff9aab1
@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:re
…
color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}x:i}
```

## prints {"mode":"copy"}: code

```
length 74087, sha256 d7520dfdb4a2cfbf
@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:re
…
olor:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}x:i;}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 74086, sha256 9667852ccff9aab1
@layer a{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:re
…
color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}x:i}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 619591, sha256 9baa145190c828e9
AtRule[0,6] index=0 rangeOf:block=[8,6] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[9,43] index=0 rangeOf:block=[21,43] fieldCount:declarations=2 fieldCount:rules=0
Declaration[22,31] i
…
lock=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
Declaration[74082,74085] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/AtRule
```
