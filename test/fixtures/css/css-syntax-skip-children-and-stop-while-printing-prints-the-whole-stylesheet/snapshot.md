## tokenizes: tokens

```
length 186847, sha256 02d2c72c45195386
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] delim[6,7] ident[7,9] delim[9,10] ident[10,12] colon[12,13] ident[13,18] left-curly-bracket[18,19] 
…
]integer right-curly-bracket[23437,23438] ident[23438,23439] left-curly-bracket[23439,23440] ident[23440,23441] colon[23441,23442] number[23442,23443]integer right-curly-bracket[23443,23444] end=23444
```

## parses: tree

```
length 368621, sha256 1e3b048a4b25feae
Stylesheet[0,23444]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Number[4,5] value=1 intege
…
]
    prelude: Ident[23438,23439] value="c"
    declarations: Declaration[23440,23443] name="d" name[23440,23441] value[23442,23443]
      value: Number[23442,23443] value=2 integer value[23442,23443]
```

## prints {"mode":"beautify"}: code

```
length 31020, sha256 54a146f825fd5144
a {
  b: 1;
}
.c0 > d0:hover {
  color: #ff0000;
  margin: 1px;
}
.c1 > d1:hover {
  color: #ff0000;
  margin: 2px;
}
.c2 > d2:hover {
  color: #ff0000;
  margin: 3px;
}
.c3 > d3:hover {
  color: #ff0
…
n: 537px;
}
.c537 > d537:hover {
  color: #ff0000;
  margin: 538px;
}
.c538 > d538:hover {
  color: #ff0000;
  margin: 539px;
}
.c539 > d539:hover {
  color: #ff0000;
  margin: 540px;
}
c {
  d: 2;
}

```

## prints {"mode":"minify"}: code

```
length 21284, sha256 771860fd36080e0a
a{b:1}.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:red;m
…
d535:hover{color:red;margin:536px}.c536>d536:hover{color:red;margin:537px}.c537>d537:hover{color:red;margin:538px}.c538>d538:hover{color:red;margin:539px}.c539>d539:hover{color:red;margin:540px}c{d:2}
```

## prints {"mode":"copy"}: code

```
length 23444, sha256 209518b0fe0fb4d2
a{b:1}.c0>d0:hover{color:#ff0000;margin:1px}.c1>d1:hover{color:#ff0000;margin:2px}.c2>d2:hover{color:#ff0000;margin:3px}.c3>d3:hover{color:#ff0000;margin:4px}.c4>d4:hover{color:#ff0000;margin:5px}.c5>
…
0000;margin:536px}.c536>d536:hover{color:#ff0000;margin:537px}.c537>d537:hover{color:#ff0000;margin:538px}.c538>d538:hover{color:#ff0000;margin:539px}.c539>d539:hover{color:#ff0000;margin:540px}c{d:2}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"fields":["source"],"exit":false,"at":[{"type":"Declaration","do":"stop"}]}}: code

```
length 21284, sha256 771860fd36080e0a
a{b:1}.c0>d0:hover{color:red;margin:1px}.c1>d1:hover{color:red;margin:2px}.c2>d2:hover{color:red;margin:3px}.c3>d3:hover{color:red;margin:4px}.c4>d4:hover{color:red;margin:5px}.c5>d5:hover{color:red;m
…
d535:hover{color:red;margin:536px}.c536>d536:hover{color:red;margin:537px}.c537>d537:hover{color:red;margin:538px}.c538>d538:hover{color:red;margin:539px}.c539>d539:hover{color:red;margin:540px}c{d:2}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"fields":["source"],"exit":false,"at":[{"type":"Declaration","do":"stop"}]}}: visits

```
Declaration[2,5] source="b:1" !stop
```

## prints {"visit":{"types":["Declaration"],"fields":["source"],"exit":false,"at":[{"type":"Declaration","do":"stop"}]}}: visits

```
Declaration[2,5] source="b:1" !stop
```
