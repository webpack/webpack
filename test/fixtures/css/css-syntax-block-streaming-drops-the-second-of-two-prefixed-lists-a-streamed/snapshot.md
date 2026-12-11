## tokenizes: tokens

```
length 623717, sha256 9a4958374bef0327
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,17] delim[17,18] ident[18,20] colon[20,21] ident[21,26] left-curly-bracket[26,27] ident[27,32] colon[32,
…
275] ident[74275,74286] left-curly-bracket[74286,74287] ident[74287,74292] colon[74292,74293] hash[74293,74297|74294,74297]# right-curly-bracket[74297,74298] right-curly-bracket[74298,74299] end=74299
```

## parses: tree

```
length 1255984, sha256 aa249ec16319e4d9
Stylesheet[0,74299]
  rules: AtRule[0,74299] name="media" name[1,6] block[13,74299]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,
…
 Ident[74275,74286] value="placeholder"
      declarations: Declaration[74287,74297] name="color" name[74287,74292] value[74293,74297]
        value: Hash[74293,74297] value="ff0" id name[74294,74297]
```

## prints {"mode":"beautify"}: code

```
length 110385, sha256 ff5fb1f950040cf9
@media screen {
  .c0>d0:hover {
    color: red;
    margin: 1px;
  }
  .c1>d1:hover {
    color: red;
    margin: 2px;
  }
  .c2>d2:hover {
    color: red;
    margin: 3px;
  }
  .c3>d3:hover {
    c
…
z-placeholder {
    opacity: 0;
  }
  .a::placeholder {
    color: red;
  }
  .b::placeholder {
    color: #00f;
  }
  .c::placeholder {
    color: #0f0;
  }
  .d::placeholder {
    color: #ff0;
  }
}
```

## prints {"mode":"minify"}: code

```
length 74299, sha256 c3aba14b58b21a8f
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
ceholder,.b::-moz-placeholder{opacity:1}.c::-moz-placeholder,.d::-moz-placeholder{opacity:0}.a::placeholder{color:red}.b::placeholder{color:#00f}.c::placeholder{color:#0f0}.d::placeholder{color:#ff0}}
```

## prints {"mode":"copy"}: code

```
length 74299, sha256 c3aba14b58b21a8f
@media screen{.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{col
…
ceholder,.b::-moz-placeholder{opacity:1}.c::-moz-placeholder,.d::-moz-placeholder{opacity:0}.a::placeholder{color:red}.b::placeholder{color:#00f}.c::placeholder{color:#0f0}.d::placeholder{color:#ff0}}
```
