## tokenizes: tokens

```
length 622396, sha256 a6c7beececd714b1
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] at-keyword[14,23|15,23] whitespace[23,24] left-parenthesis[24,25] ident[25,32] colon[32,33] ident[33,37] right-parenthesis[37,
…
ident[74098,74104] colon[74104,74105] dimension[74105,74111|74105,74109|74109,74111]integer right-curly-bracket[74111,74112] right-curly-bracket[74112,74113] right-curly-bracket[74113,74114] end=74114
```

## parses: tree

```
length 1292548, sha256 a1d15dab3781eabb
Stylesheet[0,74114]
  rules: AtRule[0,74114] name="media" name[1,6] block[13,74114]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: AtRule[14,74113] nam
…
  declarations[1]: Declaration[74098,74111] name="margin" name[74098,74104] value[74105,74111]
          value: Dimension[74105,74111] name="px" value=1800 integer name[74109,74111] value[74105,74109]
```

## prints {"mode":"beautify"}: code

```
length 128125, sha256 c7b9e96e4e12de36
@media screen {
  @supports (display: grid) {
    .c0 > d0:hover {
      color: red;
      margin: 1px;
    }
    .c1 > d1:hover {
      color: red;
      margin: 2px;
    }
    .c2 > d2:hover {
     
…
{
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
}

```

## prints {"mode":"minify"}: code

```
length 74113, sha256 2855b6ba61117c87
@media screen{@supports(display:grid){.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;mar
…
r{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}}
```

## prints {"mode":"copy"}: code

```
length 74114, sha256 8f9c32a68586ce72
@media screen{@supports (display:grid){.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;ma
…
r{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 74113, sha256 2855b6ba61117c87
@media screen{@supports(display:grid){.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;mar
…
r{color:red;margin:1796px}.c1796>d1796:hover{color:red;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 619597, sha256 d36cd6a8765591dd
AtRule[0,6] index=0 rangeOf:block=[13,6] fieldCount:declarations=0 fieldCount:rules=0
AtRule[14,23] index=0 rangeOf:block=[38,23] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[39,73] inde
…
l fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Declaration[74098,74111] index=1 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/AtRule
/AtRule
```
