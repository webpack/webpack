## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] ([7,8] function[8,16] name[17,22] ([22,23] )[23,24] {[25,26] name[28,29] =[30,31] function[32,40] ([41,42] )[42,43] {[44,45] }[45,46] ;[46,47] name[49,56] .[56,57] name[57,60] ([60,61] typeof[61,67] name[68,69] )[69,70] ;[70,71] }[72,73] )[73,74] ([74,75] )[75,76] ;[76,77] name[78,85] .[85,86] name[86,89] ([89,90] typeof[90,96] name[97,98] )[98,99] ;[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,77]
    expression: CallExpression[7,76]
      callee: FunctionExpression[8,73]
        id: Identifier[17,22] name="setup"
        body: BlockStatement[25,73]
          body[0]: ExpressionStatement[28,47]
            expression: AssignmentExpression[28,46] operator="="
              left: Identifier[28,29] name="a"
              right: FunctionExpression[32,46]
                body: BlockStatement[44,46]
          body[1]: ExpressionStatement[49,71]
            expression: CallExpression[49,70]
              callee: MemberExpression[49,60]
                object: Identifier[49,56] name="console"
                property: Identifier[57,60] name="log"
              arguments: UnaryExpression[61,69] prefix operator="typeof"
                argument: Identifier[68,69] name="a"
  body[2]: ExpressionStatement[78,100]
    expression: CallExpression[78,99]
      callee: MemberExpression[78,89]
        object: Identifier[78,85] name="console"
        property: Identifier[86,89] name="log"
      arguments: UnaryExpression[90,98] prefix operator="typeof"
        argument: Identifier[97,98] name="a"
```

## prints {"mode":"beautify"}: code

```
var a;
(
  function setup() {
    a = function () {};
    console.log(typeof a);
  }
)();
console.log(typeof a);
```

## prints {"mode":"minify"}: code

```
var a;(function setup(){a=function(){};console.log(typeof a)})();console.log(typeof a);
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
var a=function(){};console.log(typeof a),console.log(typeof a);
```

## prints {"mode":"copy"}: code

```
var a;
(function setup() {
	a = function () {};
	console.log(typeof a);
})();
console.log(typeof a);

```
