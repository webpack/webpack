## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] .[11,12] name[12,15] =[16,17] function[18,26] ([27,28] )[28,29] {[30,31] return[32,38] num[39,41] ;[41,42] }[43,44] ;[44,45] name[46,53] .[53,54] name[54,57] ([57,58] name[58,62] .[62,63] name[63,66] ([66,67] +/-[67,68] num[68,69] )[69,70] )[70,71] ;[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: ExpressionStatement[0,45]
    expression: AssignmentExpression[0,44] operator="="
      left: MemberExpression[0,15]
        object: MemberExpression[0,11]
          object: Identifier[0,6] name="window"
          property: Identifier[7,11] name="Math"
        property: Identifier[12,15] name="abs"
      right: FunctionExpression[18,44]
        body: BlockStatement[30,44]
          body: ReturnStatement[32,42]
            argument: Literal[39,41] value=99 raw="99"
  body[1]: ExpressionStatement[46,72]
    expression: CallExpression[46,71]
      callee: MemberExpression[46,57]
        object: Identifier[46,53] name="console"
        property: Identifier[54,57] name="log"
      arguments: CallExpression[58,70]
        callee: MemberExpression[58,66]
          object: Identifier[58,62] name="Math"
          property: Identifier[63,66] name="abs"
        arguments: UnaryExpression[67,69] prefix operator="-"
          argument: Literal[68,69] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
window.Math.abs = function () {
  return 99;
};
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
window.Math.abs=function(){return 99};console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
window.Math.abs = function () { return 99; }; console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
window.Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
window.Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
window.Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
window.Math.abs=function(){return 99},console.log(Math.abs(-1));
```
