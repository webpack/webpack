## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,19] )[19,20] {[21,22] var[24,27] name[28,32] =[33,34] [[35,36] ][36,37] ;[37,38] var[40,43] name[44,49] =[50,51] function[52,60] ([61,62] )[62,63] {[64,65] name[68,72] .[72,73] name[73,77] ([77,78] name[78,84] [[84,85] name[85,90] ][90,91] )[91,92] ;[92,93] name[96,103] .[103,104] name[104,107] ([107,108] name[108,113] )[113,114] ;[114,115] }[117,118] ;[118,119] for[121,124] ([125,126] var[126,129] name[130,135] =[136,137] num[138,139] ;[139,140] name[141,146] </>/<=/>=[147,148] name[149,155] .[155,156] name[156,162] ;[162,163] name[164,169] ++/--[169,171] )[171,172] name[173,178] ([178,179] )[179,180] ;[180,181] return[183,189] name[190,194] .[194,195] name[195,199] ([199,200] )[200,201] ;[201,202] }[203,204] name[205,212] .[212,213] name[213,216] ([216,217] name[217,220] ([220,221] [[221,222] num[222,223] ,[223,224] num[225,226] ][226,227] )[227,228] )[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: FunctionDeclaration[0,204]
    id: Identifier[9,12] name="run"
    params: Identifier[13,19] name="values"
    body: BlockStatement[21,204]
      body[0]: VariableDeclaration[24,38] kind="var"
        declarations: VariableDeclarator[28,37]
          id: Identifier[28,32] name="seen"
          init: ArrayExpression[35,37]
      body[1]: VariableDeclaration[40,119] kind="var"
        declarations: VariableDeclarator[44,118]
          id: Identifier[44,49] name="visit"
          init: FunctionExpression[52,118]
            body: BlockStatement[64,118]
              body[0]: ExpressionStatement[68,93]
                expression: CallExpression[68,92]
                  callee: MemberExpression[68,77]
                    object: Identifier[68,72] name="seen"
                    property: Identifier[73,77] name="push"
                  arguments: MemberExpression[78,91] computed
                    object: Identifier[78,84] name="values"
                    property: Identifier[85,90] name="index"
              body[1]: ExpressionStatement[96,115]
                expression: CallExpression[96,114]
                  callee: MemberExpression[96,107]
                    object: Identifier[96,103] name="console"
                    property: Identifier[104,107] name="log"
                  arguments: Identifier[108,113] name="index"
      body[2]: ForStatement[121,181]
        init: VariableDeclaration[126,139] kind="var"
          declarations: VariableDeclarator[130,139]
            id: Identifier[130,135] name="index"
            init: Literal[138,139] value=0 raw="0"
        test: BinaryExpression[141,162] operator="<"
          left: Identifier[141,146] name="index"
          right: MemberExpression[149,162]
            object: Identifier[149,155] name="values"
            property: Identifier[156,162] name="length"
        update: UpdateExpression[164,171] operator="++"
          argument: Identifier[164,169] name="index"
        body: ExpressionStatement[173,181]
          expression: CallExpression[173,180]
            callee: Identifier[173,178] name="visit"
      body[3]: ReturnStatement[183,202]
        argument: CallExpression[190,201]
          callee: MemberExpression[190,199]
            object: Identifier[190,194] name="seen"
            property: Identifier[195,199] name="join"
  body[1]: ExpressionStatement[205,230]
    expression: CallExpression[205,229]
      callee: MemberExpression[205,216]
        object: Identifier[205,212] name="console"
        property: Identifier[213,216] name="log"
      arguments: CallExpression[217,228]
        callee: Identifier[217,220] name="run"
        arguments: ArrayExpression[221,227]
          elements[0]: Literal[222,223] value=4 raw="4"
          elements[1]: Literal[225,226] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
function run(values) {
  var seen = [];
  var visit =
    function() {
      seen.push(values[index]);
      console.log(index);
    };
  for (var index = 0; index < values.length; index++) visit();
  return seen.join();
}
console.log(run([4, 5]));
```

## prints {"mode":"minify"}: code

```
function run(values){var seen=[];var visit=function(){seen.push(values[index]);console.log(index)};for(var index=0;index<values.length;index++)visit();return seen.join()}console.log(run([4,5]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
function run(n){for(var o=[],r=function(){o.push(n[u]),console.log(u)},u=0;u<n.length;u++)r();return o.join()}console.log(run([4,5]));
```

## prints {"mode":"copy"}: code

```
function run(values) {
	var seen = [];
	var visit = function () {
		seen.push(values[index]);
		console.log(index);
	};
	for (var index = 0; index < values.length; index++) visit();
	return seen.join();
}
console.log(run([4, 5]));

```
