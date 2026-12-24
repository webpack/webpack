## tokenizes: tokens

```
name[0,10] .[10,11] name[11,15] .[15,16] name[16,20] =[21,22] function[23,31] ([32,33] )[33,34] {[35,36] return[37,43] num[44,46] ;[46,47] }[48,49] ;[49,50] name[51,58] .[58,59] name[59,62] ([62,63] name[63,67] .[67,68] name[68,71] ([71,72] +/-[72,73] num[73,74] )[74,75] )[75,76] ;[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: ExpressionStatement[0,50]
    expression: AssignmentExpression[0,49] operator="="
      left: MemberExpression[0,20]
        object: MemberExpression[0,15]
          object: Identifier[0,10] name="globalThis"
          property: Identifier[11,15] name="Math"
        property: Identifier[16,20] name="ceil"
      right: FunctionExpression[23,49]
        body: BlockStatement[35,49]
          body: ReturnStatement[37,47]
            argument: Literal[44,46] value=99 raw="99"
  body[1]: ExpressionStatement[51,77]
    expression: CallExpression[51,76]
      callee: MemberExpression[51,62]
        object: Identifier[51,58] name="console"
        property: Identifier[59,62] name="log"
      arguments: CallExpression[63,75]
        callee: MemberExpression[63,71]
          object: Identifier[63,67] name="Math"
          property: Identifier[68,71] name="abs"
        arguments: UnaryExpression[72,74] prefix operator="-"
          argument: Literal[73,74] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis.Math.ceil = function () {
  return 99;
};
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
globalThis.Math.ceil=function(){return 99};console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
globalThis.Math.ceil = function () { return 99; }; console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Math.ceil=function(){return 99},console.log(1);
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Math.ceil=function(){return 99},console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Math.ceil=function(){return 99},console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Math.ceil=function(){return 99},console.log(1);
```
