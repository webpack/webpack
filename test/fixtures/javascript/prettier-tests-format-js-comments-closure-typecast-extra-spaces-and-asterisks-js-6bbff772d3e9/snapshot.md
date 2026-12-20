## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] comment[13,32|15,30|13,15]/* ([32,33] name[33,36] )[36,37] ;[37,38] const[39,44] name[45,49] =[50,51] comment[52,72|54,70|52,54]/* ([72,73] name[73,76] )[76,77] ;[77,78] const[79,84] name[85,89] =[90,91] comment[92,113|94,111|92,94]/* ([113,114] name[114,117] )[117,118] ;[118,119] const[120,125] name[126,130] =[131,132] comment[133,154|135,152|133,135]/* ([154,155] name[155,158] )[158,159] ;[159,160] const[161,166] name[167,171] =[172,173] comment[174,197|176,195|174,176]/* ([197,198] name[198,201] )[201,202] ;[202,203] const[204,209] name[210,214] =[215,216] comment[217,240|219,238|217,219]/* ([240,241] name[241,244] )[244,245] ;[245,246] const[247,252] name[253,257] =[258,259] comment[260,295|262,293|260,262]/* ([295,296] name[296,299] )[299,300] ;[300,301] const[302,307] name[308,312] =[313,314] comment[315,348|317,346|315,317]/* ([348,349] name[349,352] )[352,353] ;[353,354] end=355
```

## parses: tree

```
Program[0,355] sourceType="module"
  body[0]: VariableDeclaration[0,38] kind="const"
    declarations: VariableDeclarator[6,37]
      id: Identifier[6,10] name="foo1"
      init: Identifier[33,36] name="bar"
  body[1]: VariableDeclaration[39,78] kind="const"
    declarations: VariableDeclarator[45,77]
      id: Identifier[45,49] name="foo2"
      init: Identifier[73,76] name="bar"
  body[2]: VariableDeclaration[79,119] kind="const"
    declarations: VariableDeclarator[85,118]
      id: Identifier[85,89] name="foo3"
      init: Identifier[114,117] name="bar"
  body[3]: VariableDeclaration[120,160] kind="const"
    declarations: VariableDeclarator[126,159]
      id: Identifier[126,130] name="foo4"
      init: Identifier[155,158] name="bar"
  body[4]: VariableDeclaration[161,203] kind="const"
    declarations: VariableDeclarator[167,202]
      id: Identifier[167,171] name="foo5"
      init: Identifier[198,201] name="bar"
  body[5]: VariableDeclaration[204,246] kind="const"
    declarations: VariableDeclarator[210,245]
      id: Identifier[210,214] name="foo6"
      init: Identifier[241,244] name="bar"
  body[6]: VariableDeclaration[247,301] kind="const"
    declarations: VariableDeclarator[253,300]
      id: Identifier[253,257] name="foo7"
      init: Identifier[296,299] name="bar"
  body[7]: VariableDeclaration[302,354] kind="const"
    declarations: VariableDeclarator[308,353]
      id: Identifier[308,312] name="foo8"
      init: Identifier[349,352] name="bar"
```

## prints {"mode":"beautify"}: code

```
const foo1 = bar;
const foo2 = bar;
const foo3 = bar;
const foo4 = bar;
const foo5 = bar;
const foo6 = bar;
const foo7 = bar;
const foo8 = bar;
```

## prints {"mode":"minify"}: code

```
const foo1=bar;const foo2=bar;const foo3=bar;const foo4=bar;const foo5=bar;const foo6=bar;const foo7=bar;const foo8=bar;
```

## prints {"mode":"copy"}: code

```
const foo1 = /** @type {!Foo} */(bar);
const foo2 = /** @type {!Foo} **/(bar);
const foo3 = /** @type {!Foo} * */(bar);
const foo4 = /** @type {!Foo} ***/(bar);
const foo5 = /** @type {!Foo} * * */(bar);
const foo6 = /** @type {!Foo} *****/(bar);
const foo7 = /** @type {!Foo} *   *   *   *   */(bar);
const foo8 = /** @type {!Foo}    ** *   *   */(bar);

```
