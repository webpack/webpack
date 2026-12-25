## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,14] .[14,15] name[15,21] ([21,22] )[22,23] </>/<=/>=[24,25] num[26,27] ;[27,28] var[29,32] name[33,36] =[37,38] name[39,43] .[43,44] name[44,50] ([50,51] )[51,52] </>/<=/>=[53,54] num[55,56] ;[56,57] var[58,61] name[62,65] =[66,67] name[68,72] .[72,73] name[73,79] ([79,80] )[80,81] </>/<=/>=[82,83] num[84,85] ;[85,86] var[87,90] name[91,94] =[95,96] name[97,101] .[101,102] name[102,108] ([108,109] )[109,110] </>/<=/>=[111,112] num[113,114] ;[114,115] function[116,124] name[125,126] ([126,127] )[127,128] {[129,130] if[132,134] ([135,136] name[136,139] )[139,140] return[141,147] ;[147,148] name[150,157] .[157,158] name[158,161] ([161,162] string[162,166|163,165]="f1" )[166,167] ;[167,168] name[170,177] .[177,178] name[178,181] ([181,182] string[182,186|183,185]="f2" )[186,187] ;[187,188] }[189,190] function[191,199] name[200,201] ([201,202] )[202,203] {[204,205] if[207,209] ([210,211] name[211,214] )[214,215] return[216,222] ;[222,223] if[225,227] ([228,229] name[229,232] )[232,233] return[234,240] ;[240,241] if[243,245] ([246,247] name[247,250] )[250,251] return[252,258] ;[258,259] if[261,263] ([264,265] name[265,268] )[268,269] return[270,276] ;[276,277] name[279,286] .[286,287] name[287,290] ([290,291] string[291,295|292,294]="g1" )[295,296] ;[296,297] name[299,306] .[306,307] name[307,310] ([310,311] string[311,315|312,314]="g2" )[315,316] ;[316,317] }[318,319] name[320,321] ([321,322] )[322,323] ;[323,324] name[325,326] ([326,327] )[327,328] ;[328,329] name[330,331] ([331,332] )[332,333] ;[333,334] name[335,336] ([336,337] )[337,338] ;[338,339] end=340
```

## parses: tree

```
Program[0,340] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="var"
    declarations: VariableDeclarator[4,27]
      id: Identifier[4,7] name="foo"
      init: BinaryExpression[10,27] operator=">"
        left: CallExpression[10,23]
          callee: MemberExpression[10,21]
            object: Identifier[10,14] name="Math"
            property: Identifier[15,21] name="random"
        right: Literal[26,27] value=2 raw="2"
  body[1]: VariableDeclaration[29,57] kind="var"
    declarations: VariableDeclarator[33,56]
      id: Identifier[33,36] name="bar"
      init: BinaryExpression[39,56] operator=">"
        left: CallExpression[39,52]
          callee: MemberExpression[39,50]
            object: Identifier[39,43] name="Math"
            property: Identifier[44,50] name="random"
        right: Literal[55,56] value=2 raw="2"
  body[2]: VariableDeclaration[58,86] kind="var"
    declarations: VariableDeclarator[62,85]
      id: Identifier[62,65] name="baz"
      init: BinaryExpression[68,85] operator=">"
        left: CallExpression[68,81]
          callee: MemberExpression[68,79]
            object: Identifier[68,72] name="Math"
            property: Identifier[73,79] name="random"
        right: Literal[84,85] value=2 raw="2"
  body[3]: VariableDeclaration[87,115] kind="var"
    declarations: VariableDeclarator[91,114]
      id: Identifier[91,94] name="baa"
      init: BinaryExpression[97,114] operator=">"
        left: CallExpression[97,110]
          callee: MemberExpression[97,108]
            object: Identifier[97,101] name="Math"
            property: Identifier[102,108] name="random"
        right: Literal[113,114] value=2 raw="2"
  body[4]: FunctionDeclaration[116,190]
    id: Identifier[125,126] name="f"
    body: BlockStatement[129,190]
      body[0]: IfStatement[132,148]
        test: Identifier[136,139] name="foo"
        consequent: ReturnStatement[141,148]
      body[1]: ExpressionStatement[150,168]
        expression: CallExpression[150,167]
          callee: MemberExpression[150,161]
            object: Identifier[150,157] name="console"
            property: Identifier[158,161] name="log"
          arguments: Literal[162,166] value="f1" raw="\"f1\""
      body[2]: ExpressionStatement[170,188]
        expression: CallExpression[170,187]
          callee: MemberExpression[170,181]
            object: Identifier[170,177] name="console"
            property: Identifier[178,181] name="log"
          arguments: Literal[182,186] value="f2" raw="\"f2\""
  body[5]: FunctionDeclaration[191,319]
    id: Identifier[200,201] name="g"
    body: BlockStatement[204,319]
      body[0]: IfStatement[207,223]
        test: Identifier[211,214] name="foo"
        consequent: ReturnStatement[216,223]
      body[1]: IfStatement[225,241]
        test: Identifier[229,232] name="bar"
        consequent: ReturnStatement[234,241]
      body[2]: IfStatement[243,259]
        test: Identifier[247,250] name="baz"
        consequent: ReturnStatement[252,259]
      body[3]: IfStatement[261,277]
        test: Identifier[265,268] name="baa"
        consequent: ReturnStatement[270,277]
      body[4]: ExpressionStatement[279,297]
        expression: CallExpression[279,296]
          callee: MemberExpression[279,290]
            object: Identifier[279,286] name="console"
            property: Identifier[287,290] name="log"
          arguments: Literal[291,295] value="g1" raw="\"g1\""
      body[5]: ExpressionStatement[299,317]
        expression: CallExpression[299,316]
          callee: MemberExpression[299,310]
            object: Identifier[299,306] name="console"
            property: Identifier[307,310] name="log"
          arguments: Literal[311,315] value="g2" raw="\"g2\""
  body[6]: ExpressionStatement[320,324]
    expression: CallExpression[320,323]
      callee: Identifier[320,321] name="f"
  body[7]: ExpressionStatement[325,329]
    expression: CallExpression[325,328]
      callee: Identifier[325,326] name="g"
  body[8]: ExpressionStatement[330,334]
    expression: CallExpression[330,333]
      callee: Identifier[330,331] name="f"
  body[9]: ExpressionStatement[335,339]
    expression: CallExpression[335,338]
      callee: Identifier[335,336] name="g"
```

## prints {"mode":"beautify"}: code

```
var foo = Math.random() > 2;
var bar = Math.random() > 2;
var baz = Math.random() > 2;
var baa = Math.random() > 2;
function f() {
  if (foo) return;
  console.log("f1");
  console.log("f2");
}
function g() {
  if (foo) return;
  if (bar) return;
  if (baz) return;
  if (baa) return;
  console.log("g1");
  console.log("g2");
}
f();
g();
f();
g();
```

## prints {"mode":"minify"}: code

```
var foo=Math.random()>2;var bar=Math.random()>2;var baz=Math.random()>2;var baa=Math.random()>2;function f(){if(foo)return;console.log("f1");console.log("f2")}function g(){if(foo)return;if(bar)return;if(baz)return;if(baa)return;console.log("g1");console.log("g2")}f();g();f();g();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var foo=Math.random()>2,bar=Math.random()>2,baz=Math.random()>2,baa=Math.random()>2;function f(){foo||(console.log("f1"),console.log("f2"))}function g(){foo||bar||baz||baa||(console.log("g1"),console.log("g2"))}f(),g(),f(),g();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"map":true}: code

```
var foo=Math.random()>2,bar=Math.random()>2,baz=Math.random()>2,baa=Math.random()>2;function f(){foo||(console.log(`f1`),console.log(`f2`))}function g(){foo||bar||baz||baa||(console.log(`g1`),console.log(`g2`))}f(),g(),f(),g();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"map":true}: map

```
1:0 var  <- 1:0
1:4 foo= <- 1:4 foo
1:8 Math.random()> <- 1:10 Math
1:22 2, <- 1:26
1:24 bar= <- 2:4 bar
1:28 Math.random()> <- 2:10 Math
1:42 2, <- 2:26
1:44 baz= <- 3:4 baz
1:48 Math.random()> <- 3:10 Math
1:62 2, <- 3:26
1:64 baa= <- 4:4 baa
1:68 Math.random()> <- 4:10 Math
1:82 2; <- 4:26
1:84 function  <- 5:0
1:93 f(){ <- 5:9 f
1:97 foo|| <- 6:5 foo
1:102 ( <- 7:1
1:103 console.log( <- 7:1 console
1:115 `f1`), <- 7:13
1:121 console.log( <- 8:1 console
1:133 `f2`))} <- 8:13
1:140 function  <- 10:0
1:149 g(){ <- 10:9 g
1:153 foo|| <- 11:5 foo
1:158 bar|| <- 12:5 bar
1:163 baz|| <- 13:5 baz
1:168 baa|| <- 14:5 baa
1:173 ( <- 15:1
1:174 console.log( <- 15:1 console
1:186 `g1`), <- 15:13
1:192 console.log( <- 16:1 console
1:204 `g2`))} <- 16:13
1:211 f(), <- 18:0 f
1:215 g(), <- 19:0 g
1:219 f(), <- 20:0 f
1:223 g(); <- 21:0 g
```

## prints {"mode":"copy"}: code

```
var foo = Math.random() > 2;
var bar = Math.random() > 2;
var baz = Math.random() > 2;
var baa = Math.random() > 2;
function f() {
	if (foo) return;
	console.log("f1");
	console.log("f2");
}
function g() {
	if (foo) return;
	if (bar) return;
	if (baz) return;
	if (baa) return;
	console.log("g1");
	console.log("g2");
}
f();
g();
f();
g();

```
