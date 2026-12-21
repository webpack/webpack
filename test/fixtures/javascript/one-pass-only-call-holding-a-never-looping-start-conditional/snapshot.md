## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] false[14,19] ;[19,20] name[21,28] .[28,29] name[29,49] =[50,51] function[52,60] ([61,62] )[62,63] {[64,65] if[67,69] ([70,71] name[71,78] )[78,79] for[80,83] ([84,85] var[85,88] name[89,94] =[95,96] num[97,98] ;[98,99] num[100,101] ;[101,102] )[102,103] ;[103,104] name[106,113] .[113,114] name[114,117] ([117,118] string[118,131|119,130]="conditional" ,[131,132] name[133,138] )[138,139] ;[139,140] }[141,142] ;[142,143] name[144,151] .[151,152] name[152,172] ([172,173] )[173,174] ;[174,175] name[176,183] =[184,185] true[186,190] ;[190,191] name[192,199] .[199,200] name[200,220] ([220,221] )[221,222] ;[222,223] end=224
```

## parses: tree

```
Program[0,224] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,11] name="enabled"
      init: Literal[14,19] value=false raw="false"
  body[1]: ExpressionStatement[21,143]
    expression: AssignmentExpression[21,142] operator="="
      left: MemberExpression[21,49]
        object: Identifier[21,28] name="console"
        property: Identifier[29,49] name="firstLoopConditional"
      right: FunctionExpression[52,142]
        body: BlockStatement[64,142]
          body[0]: IfStatement[67,104]
            test: Identifier[71,78] name="enabled"
            consequent: ForStatement[80,104]
              init: VariableDeclaration[85,98] kind="var"
                declarations: VariableDeclarator[89,98]
                  id: Identifier[89,94] name="value"
                  init: Literal[97,98] value=5 raw="5"
              test: Literal[100,101] value=0 raw="0"
              body: EmptyStatement[103,104]
          body[1]: ExpressionStatement[106,140]
            expression: CallExpression[106,139]
              callee: MemberExpression[106,117]
                object: Identifier[106,113] name="console"
                property: Identifier[114,117] name="log"
              arguments[0]: Literal[118,131] value="conditional" raw="\"conditional\""
              arguments[1]: Identifier[133,138] name="value"
  body[2]: ExpressionStatement[144,175]
    expression: CallExpression[144,174]
      callee: MemberExpression[144,172]
        object: Identifier[144,151] name="console"
        property: Identifier[152,172] name="firstLoopConditional"
  body[3]: ExpressionStatement[176,191]
    expression: AssignmentExpression[176,190] operator="="
      left: Identifier[176,183] name="enabled"
      right: Literal[186,190] value=true raw="true"
  body[4]: ExpressionStatement[192,223]
    expression: CallExpression[192,222]
      callee: MemberExpression[192,220]
        object: Identifier[192,199] name="console"
        property: Identifier[200,220] name="firstLoopConditional"
```

## prints {"mode":"beautify"}: code

```
var enabled = false;
console.firstLoopConditional = function () {
  if (enabled) for (var value = 5; 0;) ;
  console.log("conditional", value);
};
console.firstLoopConditional();
enabled = true;
console.firstLoopConditional();
```

## prints {"mode":"minify"}: code

```
var enabled=false;console.firstLoopConditional=function(){if(enabled)for(var value=5;0;);console.log("conditional",value)};console.firstLoopConditional();enabled=true;console.firstLoopConditional();
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{}}: code

```
var enabled=!1;console.firstLoopConditional=function(){if(enabled)for(var value=5;0;);console.log("conditional",value)},console.firstLoopConditional(),enabled=!0,console.firstLoopConditional();
```

## prints {"mode":"minify","sourceType":"script","mangle":true,"compress":{}}: code

```
var enabled=!1;console.firstLoopConditional=function(){if(enabled)for(var o=5;0;);console.log("conditional",o)},console.firstLoopConditional(),enabled=!0,console.firstLoopConditional();
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{}}: code

```
var enabled=!1;console.firstLoopConditional=function(){if(enabled)for(var value=5;0;);console.log("conditional",value)},console.firstLoopConditional(),enabled=!0,console.firstLoopConditional();
```

## prints {"mode":"minify","sourceType":"module","mangle":true,"compress":{}}: code

```
var o=!1;console.firstLoopConditional=function(){if(o)for(var n=5;0;);console.log("conditional",n)},console.firstLoopConditional(),o=!0,console.firstLoopConditional();
```

## prints {"mode":"copy"}: code

```
var enabled = false;
console.firstLoopConditional = function () {
	if (enabled) for (var value = 5; 0;);
	console.log("conditional", value);
};
console.firstLoopConditional();
enabled = true;
console.firstLoopConditional();

```
