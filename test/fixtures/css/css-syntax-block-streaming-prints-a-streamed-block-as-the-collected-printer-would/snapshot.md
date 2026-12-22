## tokenizes: tokens

```
length 464121, sha256 8bc68a463086cbe8
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] semicolon[15,16] delim[16,17] whitespace[17,18] delim[18,19] ident[19,21] left-curly-bracket[21,22] ident[22,27] col
…
lim[43368,43369] ident[43369,43374] left-curly-bracket[43374,43375] ident[43375,43380] colon[43380,43381] ident[43381,43384] right-curly-bracket[43384,43385] right-curly-bracket[43385,43386] end=43386
```

## parses: tree

```
length 924282, sha256 c6410a401cbf3aef
Stylesheet[0,43386]
  rules: QualifiedRule[0,43386] block[5,43386]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,15] name="color" name[6,
…
alue="."
      prelude[3]: Ident[43369,43374] value="n2340"
      declarations: Declaration[43375,43384] name="color" name[43375,43380] value[43381,43384]
        value: Ident[43381,43384] value="red"
```

## prints {"mode":"beautify"}: code

```
length 76167, sha256 1d2b81b2db34fdd2
.root {
  color: red;
  & .n0 {
    color: red;
  }
  & .n1 {
    color: red;
  }
  & .n2 {
    color: red;
  }
  & .n3 {
    color: red;
  }
  & .n4 {
    color: red;
  }
  & .n5 {
    color: red;
  
…
  & .n2335 {
    color: red;
  }
  & .n2336 {
    color: red;
  }
  & .n2337 {
    color: red;
  }
  & .n2338 {
    color: red;
  }
  & .n2339 {
    color: red;
  }
  & .n2340 {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
length 19986, sha256 14c7326d7ffc21b3
.root{color:red;& .n0,& .n1,& .n10,& .n100,& .n1000,& .n1001,& .n1002,& .n1003,& .n1004,& .n1005,& .n1006,& .n1007,& .n1008,& .n1009,& .n101,& .n1010,& .n1011,& .n1012,& .n1013,& .n1014,& .n1015,& .n1
…
 .n978,& .n979,& .n98,& .n980,& .n981,& .n982,& .n983,& .n984,& .n985,& .n986,& .n987,& .n988,& .n989,& .n99,& .n990,& .n991,& .n992,& .n993,& .n994,& .n995,& .n996,& .n997,& .n998,& .n999{color:red}}
```

## prints {"mode":"copy"}: code

```
length 43386, sha256 b04e5b4c3bc14cb5
.root{color:red;& .n0{color:red}& .n1{color:red}& .n2{color:red}& .n3{color:red}& .n4{color:red}& .n5{color:red}& .n6{color:red}& .n7{color:red}& .n8{color:red}& .n9{color:red}& .n10{color:red}& .n11{
…
olor:red}& .n2331{color:red}& .n2332{color:red}& .n2333{color:red}& .n2334{color:red}& .n2335{color:red}& .n2336{color:red}& .n2337{color:red}& .n2338{color:red}& .n2339{color:red}& .n2340{color:red}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 19986, sha256 14c7326d7ffc21b3
.root{color:red;& .n0,& .n1,& .n10,& .n100,& .n1000,& .n1001,& .n1002,& .n1003,& .n1004,& .n1005,& .n1006,& .n1007,& .n1008,& .n1009,& .n101,& .n1010,& .n1011,& .n1012,& .n1013,& .n1014,& .n1015,& .n1
…
 .n978,& .n979,& .n98,& .n980,& .n981,& .n982,& .n983,& .n984,& .n985,& .n986,& .n987,& .n988,& .n989,& .n99,& .n990,& .n991,& .n992,& .n993,& .n994,& .n995,& .n996,& .n997,& .n998,& .n999{color:red}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 547830, sha256 54304d2bd54529dc
QualifiedRule[0,0] index=0 rangeOf:block=[5,0] fieldCount:declarations=0 fieldCount:rules=0
Declaration[6,15] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Quali
…
k=[43374,43385] fieldCount:declarations=1 fieldCount:rules=0
Declaration[43375,43384] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/QualifiedRule
```
