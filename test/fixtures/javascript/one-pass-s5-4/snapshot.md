## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] ([11,12] function[12,20] ([21,22] )[22,23] {[24,25] return[27,33] function[34,42] ([43,44] )[44,45] {[46,47] }[47,48] ;[48,49] }[50,51] )[51,52] ([52,53] )[53,54] ;[54,55] var[56,59] name[60,65] =[66,67] ([68,69] ([69,70] )[70,71] =>[72,74] ([75,76] )[76,77] =>[78,80] num[81,82] )[82,83] ([83,84] )[84,85] ;[85,86] name[87,94] .[94,95] name[95,98] ([98,99] name[99,103] .[103,104] name[104,108] ,[108,109] name[110,115] .[115,116] name[116,120] ,[120,121] [[122,123] ([123,124] ([124,125] )[125,126] =>[127,129] ([130,131] )[131,132] =>[133,135] num[136,137] )[137,138] ([138,139] )[139,140] ][140,141] [[141,142] num[142,143] ][143,144] .[144,145] name[145,149] )[149,150] ;[150,151] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body[0]: VariableDeclaration[0,55] kind="var"
    declarations: VariableDeclarator[4,54]
      id: Identifier[4,8] name="made"
      init: CallExpression[11,54]
        callee: FunctionExpression[12,51]
          body: BlockStatement[24,51]
            body: ReturnStatement[27,49]
              argument: FunctionExpression[34,48]
                body: BlockStatement[46,48]
  body[1]: VariableDeclaration[56,86] kind="var"
    declarations: VariableDeclarator[60,85]
      id: Identifier[60,65] name="arrow"
      init: CallExpression[68,85]
        callee: ArrowFunctionExpression[69,82] expression
          body: ArrowFunctionExpression[75,82] expression
            body: Literal[81,82] value=1 raw="1"
  body[2]: ExpressionStatement[87,151]
    expression: CallExpression[87,150]
      callee: MemberExpression[87,98]
        object: Identifier[87,94] name="console"
        property: Identifier[95,98] name="log"
      arguments[0]: MemberExpression[99,108]
        object: Identifier[99,103] name="made"
        property: Identifier[104,108] name="name"
      arguments[1]: MemberExpression[110,120]
        object: Identifier[110,115] name="arrow"
        property: Identifier[116,120] name="name"
      arguments[2]: MemberExpression[122,149]
        object: MemberExpression[122,144] computed
          object: ArrayExpression[122,141]
            elements: CallExpression[123,140]
              callee: ArrowFunctionExpression[124,137] expression
                body: ArrowFunctionExpression[130,137] expression
                  body: Literal[136,137] value=1 raw="1"
          property: Literal[142,143] value=0 raw="0"
        property: Identifier[145,149] name="name"
```

## prints {"mode":"beautify"}: code

```
var made =
  function () {
    return function () {};
  }();
var arrow = (() => () => 1)();
console.log(made.name, arrow.name, [(() => () => 1)()][0].name);
```

## prints {"mode":"minify"}: code

```
var made=function(){return function(){}}();var arrow=(()=>()=>1)();console.log(made.name,arrow.name,[(()=>()=>1)()][0].name);
```

## prints {"mode":"copy"}: code

```
var made = (function () {
	return function () {};
})();
var arrow = (() => () => 1)();
console.log(made.name, arrow.name, [(() => () => 1)()][0].name);

```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false}: code

```
var made=function(){return function(){}}(),arrow=(()=>()=>1)();console.log(made.name,arrow.name,[()=>1][0].name);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var made=function(){},arrow=()=>1;console.log(made.name,arrow.name,[()=>1][0].name);
```
