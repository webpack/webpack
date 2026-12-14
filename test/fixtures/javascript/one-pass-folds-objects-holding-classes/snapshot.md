## tokenizes: tokens

```
comment[0,76|2,76|0,2]// var[77,80] name[81,87] =[88,89] {[90,91] name[92,95] :[95,96] class[97,102] {[103,104] name[105,116] ([116,117] name[117,118] )[118,119] {[120,121] this[122,126] .[126,127] name[127,128] =[129,130] name[131,132] ;[132,133] }[134,135] }[136,137] ,[137,138] name[139,143] :[143,144] num[145,146] ,[146,147] name[148,152] :[152,153] string[154,159|155,158]="box" }[160,161] ;[161,162] name[163,170] .[170,171] name[171,174] ([174,175] new[175,178] name[179,185] .[185,186] name[186,189] ([189,190] name[190,196] .[196,197] name[197,201] )[201,202] .[202,203] name[203,204] ,[204,205] name[206,212] .[212,213] name[213,217] ,[217,218] typeof[219,225] name[226,232] .[232,233] name[233,236] )[236,237] ;[237,238] comment[239,296|241,296|239,241]// function[297,305] name[306,309] ([309,310] )[310,311] {[312,313] name[314,321] .[321,322] name[322,325] ([325,326] string[326,332|327,331]="made" )[332,333] ;[333,334] return[335,341] string[342,345|343,344]="m" ;[345,346] }[347,348] var[349,352] name[353,357] =[358,359] {[360,361] name[362,368] :[368,369] class[370,375] {[376,377] [[378,379] name[379,382] ([382,383] )[383,384] ][384,385] ([385,386] )[386,387] {[388,389] }[389,390] }[391,392] ,[392,393] name[394,398] :[398,399] num[400,401] }[402,403] ;[403,404] name[405,412] .[412,413] name[413,416] ([416,417] name[417,421] .[421,422] name[422,426] )[426,427] ;[427,428] function[429,437] name[438,444] ([444,445] )[445,446] {[447,448] var[450,453] name[454,455] =[456,457] {[458,459] name[460,461] :[461,462] class[463,468] extends[469,476] name[477,483] {[484,485] }[485,486] ,[486,487] name[488,489] :[489,490] num[491,492] }[493,494] ;[494,495] return[497,503] name[504,505] .[505,506] name[506,507] +/-[508,509] ([510,511] new[511,514] name[515,516] .[516,517] name[517,518] ([518,519] )[519,520] instanceof[521,531] name[532,538] ?[539,540] num[541,542] :[543,544] num[545,546] )[546,547] ;[547,548] }[549,550] name[551,558] .[558,559] name[559,562] ([562,563] name[563,569] ([569,570] )[570,571] )[571,572] ;[572,573] end=574
```

## parses: tree

```
Program[0,574] sourceType="module"
  body[0]: VariableDeclaration[77,162] kind="var"
    declarations: VariableDeclarator[81,161]
      id: Identifier[81,87] name="shapes"
      init: ObjectExpression[90,161]
        properties[0]: Property[92,137] kind="init"
          key: Identifier[92,95] name="Box"
          value: ClassExpression[97,137]
            body: ClassBody[103,137]
              body: MethodDefinition[105,135] kind="constructor"
                key: Identifier[105,116] name="constructor"
                value: FunctionExpression[116,135]
                  params: Identifier[117,118] name="n"
                  body: BlockStatement[120,135]
                    body: ExpressionStatement[122,133]
                      expression: AssignmentExpression[122,132] operator="="
                        left: MemberExpression[122,128]
                          object: ThisExpression[122,126]
                          property: Identifier[127,128] name="n"
                        right: Identifier[131,132] name="n"
        properties[1]: Property[139,146] kind="init"
          key: Identifier[139,143] name="size"
          value: Literal[145,146] value=2 raw="2"
        properties[2]: Property[148,159] kind="init"
          key: Identifier[148,152] name="name"
          value: Literal[154,159] value="box" raw="\"box\""
  body[1]: ExpressionStatement[163,238]
    expression: CallExpression[163,237]
      callee: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      arguments[0]: MemberExpression[175,204]
        object: NewExpression[175,202]
          callee: MemberExpression[179,189]
            object: Identifier[179,185] name="shapes"
            property: Identifier[186,189] name="Box"
          arguments: MemberExpression[190,201]
            object: Identifier[190,196] name="shapes"
            property: Identifier[197,201] name="size"
        property: Identifier[203,204] name="n"
      arguments[1]: MemberExpression[206,217]
        object: Identifier[206,212] name="shapes"
        property: Identifier[213,217] name="name"
      arguments[2]: UnaryExpression[219,236] prefix operator="typeof"
        argument: MemberExpression[226,236]
          object: Identifier[226,232] name="shapes"
          property: Identifier[233,236] name="Box"
  body[2]: FunctionDeclaration[297,348]
    id: Identifier[306,309] name="key"
    body: BlockStatement[312,348]
      body[0]: ExpressionStatement[314,334]
        expression: CallExpression[314,333]
          callee: MemberExpression[314,325]
            object: Identifier[314,321] name="console"
            property: Identifier[322,325] name="log"
          arguments: Literal[326,332] value="made" raw="\"made\""
      body[1]: ReturnStatement[335,346]
        argument: Literal[342,345] value="m" raw="\"m\""
  body[3]: VariableDeclaration[349,404] kind="var"
    declarations: VariableDeclarator[353,403]
      id: Identifier[353,357] name="made"
      init: ObjectExpression[360,403]
        properties[0]: Property[362,392] kind="init"
          key: Identifier[362,368] name="Logged"
          value: ClassExpression[370,392]
            body: ClassBody[376,392]
              body: MethodDefinition[378,390] computed kind="method"
                key: CallExpression[379,384]
                  callee: Identifier[379,382] name="key"
                value: FunctionExpression[385,390]
                  body: BlockStatement[388,390]
        properties[1]: Property[394,401] kind="init"
          key: Identifier[394,398] name="size"
          value: Literal[400,401] value=3 raw="3"
  body[4]: ExpressionStatement[405,428]
    expression: CallExpression[405,427]
      callee: MemberExpression[405,416]
        object: Identifier[405,412] name="console"
        property: Identifier[413,416] name="log"
      arguments: MemberExpression[417,426]
        object: Identifier[417,421] name="made"
        property: Identifier[422,426] name="size"
  body[5]: FunctionDeclaration[429,550]
    id: Identifier[438,444] name="nested"
    body: BlockStatement[447,550]
      body[0]: VariableDeclaration[450,495] kind="var"
        declarations: VariableDeclarator[454,494]
          id: Identifier[454,455] name="o"
          init: ObjectExpression[458,494]
            properties[0]: Property[460,486] kind="init"
              key: Identifier[460,461] name="K"
              value: ClassExpression[463,486]
                superClass: Identifier[477,483] name="Object"
                body: ClassBody[484,486]
            properties[1]: Property[488,492] kind="init"
              key: Identifier[488,489] name="x"
              value: Literal[491,492] value=1 raw="1"
      body[1]: ReturnStatement[497,548]
        argument: BinaryExpression[504,547] operator="+"
          left: MemberExpression[504,507]
            object: Identifier[504,505] name="o"
            property: Identifier[506,507] name="x"
          right: ConditionalExpression[511,546]
            test: BinaryExpression[511,538] operator="instanceof"
              left: NewExpression[511,520]
                callee: MemberExpression[515,518]
                  object: Identifier[515,516] name="o"
                  property: Identifier[517,518] name="K"
              right: Identifier[532,538] name="Object"
            consequent: Literal[541,542] value=1 raw="1"
            alternate: Literal[545,546] value=0 raw="0"
  body[6]: ExpressionStatement[551,573]
    expression: CallExpression[551,572]
      callee: MemberExpression[551,562]
        object: Identifier[551,558] name="console"
        property: Identifier[559,562] name="log"
      arguments: CallExpression[563,571]
        callee: Identifier[563,569] name="nested"
```

## prints {"mode":"beautify"}: code

```
var shapes =
  {
    Box: class {
      constructor(n) {
        this.n = n;
      }
    },
    size: 2,
    name: "box"
  };
console.log(new shapes.Box(shapes.size).n, shapes.name, typeof shapes.Box);
function key() {
  console.log("made");
  return "m";
}
var made =
  {
    Logged: class {
      [key()]() {}
    },
    size: 3
  };
console.log(made.size);
function nested() {
  var o = { K: class extends Object {}, x: 1 };
  return o.x + (new o.K instanceof Object ? 1 : 0);
}
console.log(nested());
```

## prints {"mode":"minify"}: code

```
var shapes={Box:class{constructor(n){this.n=n}},size:2,name:"box"};console.log(new shapes.Box(shapes.size).n,shapes.name,typeof shapes.Box);function key(){console.log("made");return"m"}var made={Logged:class{[key()](){}},size:3};console.log(made.size);function nested(){var o={K:class extends Object{},x:1};return o.x+(new o.K instanceof Object?1:0)}console.log(nested());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var shapes={Box:class{constructor(n){this.n=n}},size:2,name:"box"};console.log(new shapes.Box(2).n,"box",typeof shapes.Box);var made={Logged:class{[(console.log("made"),"m")](){}},size:3};console.log(made.size),console.log(function(){var o={K:class extends Object{},x:1};return o.x+(new o.K instanceof Object?1:0)}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var shapes={Box:class{constructor(n){this.n=n}},size:2,name:"box"};console.log(new shapes.Box(shapes.size).n,shapes.name,typeof shapes.Box);function key(){console.log("made");return"m"}var made={Logged:class{[key()](){}},size:3};console.log(made.size);function nested(){var o={K:class extends Object{},x:1};return o.x+(new o.K instanceof Object?1:0)}console.log(nested());
```

## prints {"mode":"copy"}: code

```
// A constant read off an object holding a class made running nothing folds.
var shapes = { Box: class { constructor(n) { this.n = n; } }, size: 2, name: "box" };
console.log(new shapes.Box(shapes.size).n, shapes.name, typeof shapes.Box);
// A class made running code keeps its object as written.
function key() { console.log("made"); return "m"; }
var made = { Logged: class { [key()]() {} }, size: 3 };
console.log(made.size);
function nested() {
	var o = { K: class extends Object {}, x: 1 };
	return o.x + (new o.K() instanceof Object ? 1 : 0);
}
console.log(nested());

```
