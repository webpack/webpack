## tokenizes: tokens

```
length 513181, sha256 02aa5e3da5c1e4d4
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,17] delim[17,18] ident[18,20] colon[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,
…
lon[60726,60727] ident[60727,60738] left-curly-bracket[60738,60739] ident[60739,60744] colon[60744,60745] ident[60745,60748] right-curly-bracket[60748,60749] right-curly-bracket[60749,60750] end=60750
```

## parses: tree

```
length 1034157, sha256 52549c5dcc4ef4dd
Stylesheet[0,60750]
  rules: AtRule[0,60750] name="media" name[1,6] block[13,60750]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,
…
:"
      prelude[4]: Ident[60727,60738] value="placeholder"
      declarations: Declaration[60739,60748] name="color" name[60739,60744] value[60745,60748]
        value: Ident[60745,60748] value="red"
```

## prints {"mode":"beautify"}: code

```
length 93520, sha256 7a83c3c83aef7bae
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
    margin: 1487px;
  }
  .c1487 > d1487:hover {
    color: red;
    margin: 1488px;
  }
  .a::-moz-placeholder,
  .b::-moz-placeholder {
    opacity: 1;
  }
  .a::placeholder {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
length 60750, sha256 2eebb110c95ff7d6
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
1485:hover{color:red;margin:1486px}.c1486>d1486:hover{color:red;margin:1487px}.c1487>d1487:hover{color:red;margin:1488px}.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}}
```

## prints {"mode":"copy"}: code

```
length 60750, sha256 2eebb110c95ff7d6
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
1485:hover{color:red;margin:1486px}.c1486>d1486:hover{color:red;margin:1487px}.c1487>d1487:hover{color:red;margin:1488px}.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 60750, sha256 2eebb110c95ff7d6
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
1485:hover{color:red;margin:1486px}.c1486>d1486:hover{color:red;margin:1487px}.c1487>d1487:hover{color:red;margin:1488px}.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 512004, sha256 63a98ebb90c78a19
AtRule[0,6] index=0 rangeOf:block=[13,6] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[14,48] index=0 rangeOf:block=[26,48] fieldCount:declarations=2 fieldCount:rules=0
Declaration[27,36]
…
Of:block=[60738,60749] fieldCount:declarations=1 fieldCount:rules=0
Declaration[60739,60748] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/AtRule
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
length 60750, sha256 2eebb110c95ff7d6
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
1485:hover{color:red;margin:1486px}.c1486>d1486:hover{color:red;margin:1487px}.c1487>d1487:hover{color:red;margin:1488px}.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}}
```
