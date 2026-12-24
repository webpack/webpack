## tokenizes: tokens

```
name[0,10] [[10,11] num[11,12] ][12,13] =[14,15] {[16,17] }[17,18] ;[18,19] name[20,30] [[30,31] num[31,32] ][32,33] .[33,34] name[34,37] =[38,39] function[40,48] ([49,50] )[50,51] {[52,53] return[54,60] num[61,63] ;[63,64] }[65,66] ;[66,67] name[68,75] .[75,76] name[76,79] ([79,80] name[80,84] .[84,85] name[85,88] ([88,89] +/-[89,90] num[90,91] )[91,92] )[92,93] ;[93,94] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: MemberExpression[0,13] computed
        object: Identifier[0,10] name="globalThis"
        property: Literal[11,12] value=0 raw="0"
      right: ObjectExpression[16,18]
  body[1]: ExpressionStatement[20,67]
    expression: AssignmentExpression[20,66] operator="="
      left: MemberExpression[20,37]
        object: MemberExpression[20,33] computed
          object: Identifier[20,30] name="globalThis"
          property: Literal[31,32] value=0 raw="0"
        property: Identifier[34,37] name="abs"
      right: FunctionExpression[40,66]
        body: BlockStatement[52,66]
          body: ReturnStatement[54,64]
            argument: Literal[61,63] value=99 raw="99"
  body[2]: ExpressionStatement[68,94]
    expression: CallExpression[68,93]
      callee: MemberExpression[68,79]
        object: Identifier[68,75] name="console"
        property: Identifier[76,79] name="log"
      arguments: CallExpression[80,92]
        callee: MemberExpression[80,88]
          object: Identifier[80,84] name="Math"
          property: Identifier[85,88] name="abs"
        arguments: UnaryExpression[89,91] prefix operator="-"
          argument: Literal[90,91] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis[0] = {};
globalThis[0].abs = function () {
  return 99;
};
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
globalThis[0]={};globalThis[0].abs=function(){return 99};console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
globalThis[0] = {}; globalThis[0].abs = function () { return 99; }; console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis[0]={},globalThis[0].abs=function(){return 99},console.log(1);
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis[0]={},globalThis[0].abs=function(){return 99},console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis[0]={},globalThis[0].abs=function(){return 99},console.log(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis[0]={},globalThis[0].abs=function(){return 99},console.log(1);
```
