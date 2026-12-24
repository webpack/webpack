## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] =[9,10] function[11,19] ([20,21] )[21,22] {[23,24] return[25,31] num[32,34] ;[34,35] }[36,37] ;[37,38] name[39,46] .[46,47] name[47,50] ([50,51] name[51,55] .[55,56] name[56,59] ([59,60] +/-[60,61] num[61,62] )[62,63] )[63,64] ;[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExpressionStatement[0,38]
    expression: AssignmentExpression[0,37] operator="="
      left: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="abs"
      right: FunctionExpression[11,37]
        body: BlockStatement[23,37]
          body: ReturnStatement[25,35]
            argument: Literal[32,34] value=99 raw="99"
  body[1]: ExpressionStatement[39,65]
    expression: CallExpression[39,64]
      callee: MemberExpression[39,50]
        object: Identifier[39,46] name="console"
        property: Identifier[47,50] name="log"
      arguments: CallExpression[51,63]
        callee: MemberExpression[51,59]
          object: Identifier[51,55] name="Math"
          property: Identifier[56,59] name="abs"
        arguments: UnaryExpression[60,62] prefix operator="-"
          argument: Literal[61,62] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Math.abs = function () {
  return 99;
};
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
Math.abs=function(){return 99};console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
Math.abs = function () { return 99; }; console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
Math.abs=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
Math.abs=function(){return 99},console.log(Math.abs(-1));
```
