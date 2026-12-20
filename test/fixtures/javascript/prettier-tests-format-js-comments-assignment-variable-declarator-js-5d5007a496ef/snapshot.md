## tokenizes: tokens

```
name[0,3] name[4,6] comment[7,17|9,17|7,9]// =[19,20] num[21,22] ;[22,23] name[24,27] name[28,31] comment[32,42|34,42|32,34]// =[44,45] num[46,47] ;[47,48] name[49,52] name[53,55] comment[56,69|58,67|56,58]/* =[71,72] num[73,74] ;[74,75] name[76,79] name[80,83] comment[84,97|86,95|84,86]/* =[99,100] num[101,102] ;[102,103] name[104,107] name[108,110] comment[111,124|113,122|111,113]/* =[126,127] num[128,129] ;[129,130] name[131,134] name[135,138] comment[139,152|141,150|139,141]/* =[154,155] num[156,157] ;[157,158] name[159,162] name[163,165] =[166,167] comment[168,178|170,178|168,170]// num[179,180] ;[180,181] name[182,185] name[186,189] =[190,191] comment[192,202|194,202|192,194]// num[203,204] ;[204,205] name[206,209] name[210,212] =[213,214] comment[215,228|217,226|215,217]/* num[229,230] ;[230,231] name[232,235] name[236,239] =[240,241] comment[242,255|244,253|242,244]/* num[256,257] ;[257,258] end=259
```

## parses: tree

```
Program[0,259] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="let"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,6] name="a1"
      init: Literal[21,22] value=1 raw="1"
  body[1]: VariableDeclaration[24,48] kind="let"
    declarations: VariableDeclarator[28,47]
      id: Identifier[28,31] name="a12"
      init: Literal[46,47] value=1 raw="1"
  body[2]: VariableDeclaration[49,75] kind="let"
    declarations: VariableDeclarator[53,74]
      id: Identifier[53,55] name="a2"
      init: Literal[73,74] value=1 raw="1"
  body[3]: VariableDeclaration[76,103] kind="let"
    declarations: VariableDeclarator[80,102]
      id: Identifier[80,83] name="a22"
      init: Literal[101,102] value=1 raw="1"
  body[4]: VariableDeclaration[104,130] kind="let"
    declarations: VariableDeclarator[108,129]
      id: Identifier[108,110] name="a3"
      init: Literal[128,129] value=1 raw="1"
  body[5]: VariableDeclaration[131,158] kind="let"
    declarations: VariableDeclarator[135,157]
      id: Identifier[135,138] name="a32"
      init: Literal[156,157] value=1 raw="1"
  body[6]: VariableDeclaration[159,181] kind="let"
    declarations: VariableDeclarator[163,180]
      id: Identifier[163,165] name="a4"
      init: Literal[179,180] value=1 raw="1"
  body[7]: VariableDeclaration[182,205] kind="let"
    declarations: VariableDeclarator[186,204]
      id: Identifier[186,189] name="a42"
      init: Literal[203,204] value=1 raw="1"
  body[8]: VariableDeclaration[206,231] kind="let"
    declarations: VariableDeclarator[210,230]
      id: Identifier[210,212] name="a5"
      init: Literal[229,230] value=1 raw="1"
  body[9]: VariableDeclaration[232,258] kind="let"
    declarations: VariableDeclarator[236,257]
      id: Identifier[236,239] name="a52"
      init: Literal[256,257] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let a1 = 1;
let a12 = 1;
let a2 = 1;
let a22 = 1;
let a3 = 1;
let a32 = 1;
let a4 = 1;
let a42 = 1;
let a5 = 1;
let a52 = 1;
```

## prints {"mode":"minify"}: code

```
let a1=1;let a12=1;let a2=1;let a22=1;let a3=1;let a32=1;let a4=1;let a42=1;let a5=1;let a52=1;
```

## prints {"mode":"copy"}: code

```
let a1 // comment
 = 1;
let a12
// comment
 = 1;
let a2 /* comment */
 = 1;
let a22
/* comment */
 = 1;
let a3 /*
comment */
 = 1;
let a32
/*
comment */
 = 1;
let a4 = // comment
1;
let a42 =
// comment
1;
let a5 = /* comment */
1;
let a52 =
/* comment */
1;

```
