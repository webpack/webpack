## tokenizes: tokens

```
length 622921, sha256 d88048b668af3b35
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,17] delim[17,18] ident[18,20] colon[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,
…
4169] ident[74169,74180] left-curly-bracket[74180,74181] ident[74181,74186] colon[74186,74187] hash[74187,74191|74188,74191] right-curly-bracket[74191,74192] right-curly-bracket[74192,74193] end=74193
```

## parses: tree

```
length 1254271, sha256 3e3d90785c34cc14
Stylesheet[0,74193]
  rules: AtRule[0,74193] name="media" name[1,6] block[13,74193]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,
…
4]: Ident[74169,74180] value="placeholder"
      declarations: Declaration[74181,74191] name="color" name[74181,74186] value[74187,74191]
        value: Hash[74187,74191] value="00f" name[74188,74191]
```

## prints {"mode":"beautify"}: code

```
length 113841, sha256 53dd859d3ca10221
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
hover {
    color: red;
    margin: 1800px;
  }
  .a::-moz-placeholder,
  .b::-moz-placeholder {
    opacity: 1;
  }
  .a::placeholder {
    color: red;
  }
  .b::placeholder {
    color: #00f;
  }
}

```

## prints {"mode":"minify"}: code

```
length 74193, sha256 8ea59bd3bc844bf6
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}.b::placeholder{color:#00f}}
```

## prints {"mode":"copy"}: code

```
length 74193, sha256 8ea59bd3bc844bf6
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}.b::placeholder{color:#00f}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 74193, sha256 8ea59bd3bc844bf6
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.a::placeholder{color:red}.b::placeholder{color:#00f}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 620192, sha256 2dcb981addb41956
AtRule[0,6] index=0 rangeOf:block=[13,6] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[14,48] index=0 rangeOf:block=[26,48] fieldCount:declarations=2 fieldCount:rules=0
Declaration[27,36]
…
Of:block=[74180,74192] fieldCount:declarations=1 fieldCount:rules=0
Declaration[74181,74191] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/AtRule
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
length 74141, sha256 1480928f46d65b46
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
ed;margin:1797px}.c1797>d1797:hover{color:red;margin:1798px}.c1798>d1798:hover{color:red;margin:1799px}.c1799>d1799:hover{color:red;margin:1800px}.a::placeholder{color:red}.b::placeholder{color:#00f}}
```
