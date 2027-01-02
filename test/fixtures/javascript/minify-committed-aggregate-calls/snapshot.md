## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] function[10,18] ([19,20] name[20,21] ,[21,22] name[23,24] )[24,25] {[26,27] return[29,35] name[36,37] +/-[38,39] +/-[40,41] num[41,42] ;[42,43] }[44,45] ;[45,46] name[47,54] .[54,55] name[55,58] ([58,59] name[59,60] ([60,61] num[61,62] ,[62,63] num[64,65] )[65,66] ,[66,67] name[68,69] ([69,70] num[70,71] ,[71,72] [[73,74] ][74,75] )[75,76] )[76,77] ;[77,78] name[79,86] .[86,87] name[87,90] ([90,91] string[91,97|92,96]="tail" )[97,98] ;[98,99] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body[0]: VariableDeclaration[0,46] kind="const"
    declarations: VariableDeclarator[6,45]
      id: Identifier[6,7] name="g"
      init: FunctionExpression[10,45]
        params[0]: Identifier[20,21] name="x"
        params[1]: Identifier[23,24] name="y"
        body: BlockStatement[26,45]
          body: ReturnStatement[29,43]
            argument: BinaryExpression[36,42] operator="+"
              left: Identifier[36,37] name="x"
              right: UnaryExpression[40,42] prefix operator="+"
                argument: Literal[41,42] value=1 raw="1"
  body[1]: ExpressionStatement[47,78]
    expression: CallExpression[47,77]
      callee: MemberExpression[47,58]
        object: Identifier[47,54] name="console"
        property: Identifier[55,58] name="log"
      arguments[0]: CallExpression[59,66]
        callee: Identifier[59,60] name="g"
        arguments[0]: Literal[61,62] value=1 raw="1"
        arguments[1]: Literal[64,65] value=7 raw="7"
      arguments[1]: CallExpression[68,76]
        callee: Identifier[68,69] name="g"
        arguments[0]: Literal[70,71] value=2 raw="2"
        arguments[1]: ArrayExpression[73,75]
  body[2]: ExpressionStatement[79,99]
    expression: CallExpression[79,98]
      callee: MemberExpression[79,90]
        object: Identifier[79,86] name="console"
        property: Identifier[87,90] name="log"
      arguments: Literal[91,97] value="tail" raw="\"tail\""
```

## prints {"mode":"beautify"}: code

```
const g = function (x, y) {
  return x + +1;
};
console.log(g(1, 7), g(2, []));
console.log("tail");
```

## prints {"mode":"minify"}: code

```
const g=function(x,y){return x+ +1};console.log(g(1,7),g(2,[]));console.log("tail");
```

## prints {"mode":"copy"}: code

```
const g = function (x, y) {
	return x + +1;
};
console.log(g(1, 7), g(2, []));
console.log("tail");

```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":true},"mangle":false}: code

```
console.log(2,3),console.log("tail");
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":true,"unused":false},"mangle":false}: code

```
let g=function(x,y){return x+1};console.log(g(1),g(2)),console.log("tail");
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"defaults":false},"mangle":false}: code

```
const g=function(x,y){return x+1};console.log(g(1),g(2));console.log("tail");
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{"defaults":false},"mangle":false}: code

```
console.log(2,3);console.log("tail");
```
