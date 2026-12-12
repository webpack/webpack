## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,22] =[23,24] name[25,31] .[31,32] name[32,39] ,[39,40] name[42,45] =[46,47] name[48,54] .[54,55] name[55,71] ,[71,72] name[74,77] =[78,79] name[80,86] .[86,87] name[87,103] ,[103,104] name[106,110] =[111,112] name[113,119] .[119,120] name[120,129] ;[129,130] name[131,138] .[138,139] name[139,142] ([142,143] name[143,150] ,[150,151] name[152,155] ,[155,156] name[157,160] ,[160,161] name[162,166] ,[166,167] name[168,169] +/-[170,171] name[172,178] .[178,179] name[179,195] ,[195,196] name[197,198] *[199,200] name[201,207] .[207,208] name[208,215] )[215,216] ;[216,217] name[218,225] .[225,226] name[226,229] ([229,230] +/-[230,231] name[231,237] .[237,238] name[238,245] ,[245,246] name[247,253] .[253,254] name[254,261] .[261,262] name[262,269] ([269,270] num[270,271] )[271,272] ,[272,273] name[274,275] </>/<=/>=[276,277] name[278,284] .[284,285] name[285,301] )[301,302] ;[302,303] end=304
```

## parses: tree

```
Program[0,304] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=3 raw="3"
  body[1]: VariableDeclaration[11,130] kind="var"
    declarations[0]: VariableDeclarator[15,39]
      id: Identifier[15,22] name="epsilon"
      init: MemberExpression[25,39]
        object: Identifier[25,31] name="Number"
        property: Identifier[32,39] name="EPSILON"
    declarations[1]: VariableDeclarator[42,71]
      id: Identifier[42,45] name="max"
      init: MemberExpression[48,71]
        object: Identifier[48,54] name="Number"
        property: Identifier[55,71] name="MAX_SAFE_INTEGER"
    declarations[2]: VariableDeclarator[74,103]
      id: Identifier[74,77] name="min"
      init: MemberExpression[80,103]
        object: Identifier[80,86] name="Number"
        property: Identifier[87,103] name="MIN_SAFE_INTEGER"
    declarations[3]: VariableDeclarator[106,129]
      id: Identifier[106,110] name="tiny"
      init: MemberExpression[113,129]
        object: Identifier[113,119] name="Number"
        property: Identifier[120,129] name="MIN_VALUE"
  body[2]: ExpressionStatement[131,217]
    expression: CallExpression[131,216]
      callee: MemberExpression[131,142]
        object: Identifier[131,138] name="console"
        property: Identifier[139,142] name="log"
      arguments[0]: Identifier[143,150] name="epsilon"
      arguments[1]: Identifier[152,155] name="max"
      arguments[2]: Identifier[157,160] name="min"
      arguments[3]: Identifier[162,166] name="tiny"
      arguments[4]: BinaryExpression[168,195] operator="-"
        left: Identifier[168,169] name="x"
        right: MemberExpression[172,195]
          object: Identifier[172,178] name="Number"
          property: Identifier[179,195] name="MAX_SAFE_INTEGER"
      arguments[5]: BinaryExpression[197,215] operator="*"
        left: Identifier[197,198] name="x"
        right: MemberExpression[201,215]
          object: Identifier[201,207] name="Number"
          property: Identifier[208,215] name="EPSILON"
  body[3]: ExpressionStatement[218,303]
    expression: CallExpression[218,302]
      callee: MemberExpression[218,229]
        object: Identifier[218,225] name="console"
        property: Identifier[226,229] name="log"
      arguments[0]: UnaryExpression[230,245] prefix operator="-"
        argument: MemberExpression[231,245]
          object: Identifier[231,237] name="Number"
          property: Identifier[238,245] name="EPSILON"
      arguments[1]: CallExpression[247,272]
        callee: MemberExpression[247,269]
          object: MemberExpression[247,261]
            object: Identifier[247,253] name="Number"
            property: Identifier[254,261] name="EPSILON"
          property: Identifier[262,269] name="toFixed"
        arguments: Literal[270,271] value=2 raw="2"
      arguments[2]: BinaryExpression[274,301] operator="<"
        left: Identifier[274,275] name="x"
        right: MemberExpression[278,301]
          object: Identifier[278,284] name="Number"
          property: Identifier[285,301] name="MAX_SAFE_INTEGER"
```

## prints {"mode":"beautify"}: code

```
var x = 3;
var epsilon = Number.EPSILON,
max = Number.MAX_SAFE_INTEGER,
min = Number.MIN_SAFE_INTEGER,
tiny = Number.MIN_VALUE;
console.log(
  epsilon,
  max,
  min,
  tiny,
  x - Number.MAX_SAFE_INTEGER,
  x * Number.EPSILON
);
console.log(
  -Number.EPSILON,
  Number.EPSILON.toFixed(2),
  x < Number.MAX_SAFE_INTEGER
);
```

## prints {"mode":"minify"}: code

```
var x=3;var epsilon=Number.EPSILON,max=Number.MAX_SAFE_INTEGER,min=Number.MIN_SAFE_INTEGER,tiny=Number.MIN_VALUE;console.log(epsilon,max,min,tiny,x-Number.MAX_SAFE_INTEGER,x*Number.EPSILON);console.log(-Number.EPSILON,Number.EPSILON.toFixed(2),x<Number.MAX_SAFE_INTEGER);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
var x=3,epsilon=2**-52,max=2**53-1,min=-(2**53-1),tiny=5e-324;console.log(epsilon,max,min,tiny,x-(2**53-1),x*(2**-52)),console.log(-(2**-52),(2**-52).toFixed(2),x<2**53-1);
```

## prints {"mode":"minify","compress":{},"ecma":2015,"mangle":false}: code

```
var x=3,epsilon=Number.EPSILON,max=Number.MAX_SAFE_INTEGER,min=Number.MIN_SAFE_INTEGER,tiny=5e-324;console.log(epsilon,max,min,tiny,x-Number.MAX_SAFE_INTEGER,x*Number.EPSILON),console.log(-Number.EPSILON,Number.EPSILON.toFixed(2),x<Number.MAX_SAFE_INTEGER);
```

## prints {"mode":"copy"}: code

```
var x = 3;
var epsilon = Number.EPSILON,
	max = Number.MAX_SAFE_INTEGER,
	min = Number.MIN_SAFE_INTEGER,
	tiny = Number.MIN_VALUE;
console.log(epsilon, max, min, tiny, x - Number.MAX_SAFE_INTEGER, x * Number.EPSILON);
console.log(-Number.EPSILON, Number.EPSILON.toFixed(2), x < Number.MAX_SAFE_INTEGER);

```
