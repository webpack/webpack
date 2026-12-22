## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] number[13,14]integer semicolon[14,15] whitespace[15,16] ident[16,23] colon[23,24] whitespace[24,25] string[25,28|26,27] semicolon[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] hash[37,41|38,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="z-index" name[4,11] value[13,14]
      value: Number[13,14] value=5 integer value[13,14]
    declarations[1]: Declaration[16,28] name="content" name[16,23] value[25,28]
      value: String[25,28] value="x" value[26,27]
    declarations[2]: Declaration[30,42] name="color" name[30,35] value[37,41]
      value: Hash[37,41] value="123" name[38,41]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: 5;
  content: "x";
  color: #123;
}

```

## prints {"mode":"minify"}: code

```
a{z-index:5;content:"x";color:#123}
```

## prints {"visit":{"types":["Hash","Number","String","Ident"],"fields":["value","flag:id","flag:integer"],"exit":false}}: visits

```
Ident[0,1] value="a" flag:id=false flag:integer=false
Number[13,14] value=5 flag:id=false flag:integer=true
String[25,28] value="x" flag:id=false flag:integer=false
Hash[37,41] value="123" flag:id=false flag:integer=false
```

## prints {"mode":"copy"}: code

```
a { z-index: 5; content: "x"; color: #123 }
```

## prints {"visit":{"types":["Hash","Number","String","Ident"],"fields":["value","range","flag:id","flag:integer"]}}: visits

```
Ident[0,1] value="a" range=[0,1] flag:id=false flag:integer=false
/Ident
Number[13,14] value=5 range=[13,14] flag:id=false flag:integer=true
/Number
String[25,28] value="x" range=[25,28] flag:id=false flag:integer=false
/String
Hash[37,41] value="123" range=[37,41] flag:id=false flag:integer=false
/Hash
```
