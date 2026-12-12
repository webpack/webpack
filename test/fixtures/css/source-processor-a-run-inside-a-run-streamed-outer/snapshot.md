## tokenizes: tokens

```
length 2177511, sha256 6f1498dc908ff7e2
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] whitespace[9,10] colon[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] semicolon[16,17] whitespace[17,18] ident[18
…
espace[168013,168014] colon[168014,168015] whitespace[168015,168016] dimension[168016,168019|168016,168017|168017,168019]integer whitespace[168019,168020] right-curly-bracket[168020,168021] end=168021
```

## parses: tree

```
length 1749925, sha256 4e65dc4ea7b56f81
Stylesheet[0,168021]
  rules[0]: QualifiedRule[0,168005] block[2,168005]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="col
…
   declarations: Declaration[168010,168020] name="top" name[168010,168013] value[168016,168019]
      value: Dimension[168016,168019] name="px" value=0 integer name[168017,168019] value[168016,168017]
```

## prints {"mode":"beautify"}: code

```
length 168022, sha256 1b8cff7d05b83931
a {
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;

…
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
  color: red;
}b {
  top: 0px;
}
```

## prints {"mode":"minify"}: code

```
a{color:red}b{top:0}
```

## prints {"mode":"copy"}: code

```
length 168021, sha256 12a109439de7f747
a { color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; 
…
 color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; color : red ; } b { top : 0px }
```
