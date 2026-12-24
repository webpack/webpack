## tokenizes: tokens

```
name[0,10] .[10,11] name[11,15] .[15,16] name[16,19] =[20,21] function[22,30] ([31,32] )[32,33] {[34,35] return[36,42] num[43,45] ;[45,46] }[47,48] ;[48,49] name[50,57] .[57,58] name[58,61] ([61,62] name[62,66] .[66,67] name[67,70] ([70,71] +/-[71,72] num[72,73] )[73,74] )[74,75] ;[75,76] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: ExpressionStatement[0,49]
    expression: AssignmentExpression[0,48] operator="="
      left: MemberExpression[0,19]
        object: MemberExpression[0,15]
          object: Identifier[0,10] name="globalThis"
          property: Identifier[11,15] name="Math"
        property: Identifier[16,19] name="abs"
      right: FunctionExpression[22,48]
        body: BlockStatement[34,48]
          body: ReturnStatement[36,46]
            argument: Literal[43,45] value=99 raw="99"
  body[1]: ExpressionStatement[50,76]
    expression: CallExpression[50,75]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments: CallExpression[62,74]
        callee: MemberExpression[62,70]
          object: Identifier[62,66] name="Math"
          property: Identifier[67,70] name="abs"
        arguments: UnaryExpression[71,73] prefix operator="-"
          argument: Literal[72,73] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis.Math.abs = function () {
  return 99;
};
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
globalThis.Math.abs=function(){return 99};console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
globalThis.Math.abs = function () { return 99; }; console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Math.abs=function(){return 99},console.log(Math.abs(-1));
```
