## tokenizes: tokens

```
name[0,10] .[10,11] name[11,15] [[15,16] string[16,21|17,20]="abs" ][21,22] =[23,24] function[25,33] ([34,35] )[35,36] {[37,38] return[39,45] num[46,48] ;[48,49] }[50,51] ;[51,52] name[53,60] .[60,61] name[61,64] ([64,65] name[65,69] .[69,70] name[70,73] ([73,74] +/-[74,75] num[75,76] )[76,77] )[77,78] ;[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: ExpressionStatement[0,52]
    expression: AssignmentExpression[0,51] operator="="
      left: MemberExpression[0,22] computed
        object: MemberExpression[0,15]
          object: Identifier[0,10] name="globalThis"
          property: Identifier[11,15] name="Math"
        property: Literal[16,21] value="abs" raw="'abs'"
      right: FunctionExpression[25,51]
        body: BlockStatement[37,51]
          body: ReturnStatement[39,49]
            argument: Literal[46,48] value=99 raw="99"
  body[1]: ExpressionStatement[53,79]
    expression: CallExpression[53,78]
      callee: MemberExpression[53,64]
        object: Identifier[53,60] name="console"
        property: Identifier[61,64] name="log"
      arguments: CallExpression[65,77]
        callee: MemberExpression[65,73]
          object: Identifier[65,69] name="Math"
          property: Identifier[70,73] name="abs"
        arguments: UnaryExpression[74,76] prefix operator="-"
          argument: Literal[75,76] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis.Math["abs"] = function () {
  return 99;
};
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
globalThis.Math["abs"]=function(){return 99};console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
globalThis.Math['abs'] = function () { return 99; }; console.log(Math.abs(-1));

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
