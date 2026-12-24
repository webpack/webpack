## tokenizes: tokens

```
name[0,4] .[4,5] name[5,9] .[9,10] name[10,13] =[14,15] function[16,24] ([25,26] )[26,27] {[28,29] return[30,36] num[37,39] ;[39,40] }[41,42] ;[42,43] name[44,51] .[51,52] name[52,55] ([55,56] name[56,60] .[60,61] name[61,64] ([64,65] +/-[65,66] num[66,67] )[67,68] )[68,69] ;[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: ExpressionStatement[0,43]
    expression: AssignmentExpression[0,42] operator="="
      left: MemberExpression[0,13]
        object: MemberExpression[0,9]
          object: Identifier[0,4] name="self"
          property: Identifier[5,9] name="Math"
        property: Identifier[10,13] name="abs"
      right: FunctionExpression[16,42]
        body: BlockStatement[28,42]
          body: ReturnStatement[30,40]
            argument: Literal[37,39] value=99 raw="99"
  body[1]: ExpressionStatement[44,70]
    expression: CallExpression[44,69]
      callee: MemberExpression[44,55]
        object: Identifier[44,51] name="console"
        property: Identifier[52,55] name="log"
      arguments: CallExpression[56,68]
        callee: MemberExpression[56,64]
          object: Identifier[56,60] name="Math"
          property: Identifier[61,64] name="abs"
        arguments: UnaryExpression[65,67] prefix operator="-"
          argument: Literal[66,67] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
self.Math.abs = function () {
  return 99;
};
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
self.Math.abs=function(){return 99};console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
self.Math.abs = function () { return 99; }; console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
self.Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
self.Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
self.Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
self.Math.abs=function(){return 99},console.log(Math.abs(-1));
```
