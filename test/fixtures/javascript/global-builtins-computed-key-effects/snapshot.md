## tokenizes: tokens

```
name[0,10] .[10,11] name[11,15] [[15,16] ([16,17] name[17,24] .[24,25] name[25,28] ([28,29] string[29,34|30,33]="key" )[34,35] ,[35,36] string[37,42|38,41]="abs" )[42,43] ][43,44] =[45,46] function[47,55] ([56,57] )[57,58] {[59,60] return[61,67] num[68,70] ;[70,71] }[72,73] ;[73,74] name[75,82] .[82,83] name[83,86] ([86,87] name[87,91] .[91,92] name[92,95] ([95,96] +/-[96,97] num[97,98] )[98,99] )[99,100] ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: ExpressionStatement[0,74]
    expression: AssignmentExpression[0,73] operator="="
      left: MemberExpression[0,44] computed
        object: MemberExpression[0,15]
          object: Identifier[0,10] name="globalThis"
          property: Identifier[11,15] name="Math"
        property: SequenceExpression[17,42]
          expressions[0]: CallExpression[17,35]
            callee: MemberExpression[17,28]
              object: Identifier[17,24] name="console"
              property: Identifier[25,28] name="log"
            arguments: Literal[29,34] value="key" raw="'key'"
          expressions[1]: Literal[37,42] value="abs" raw="'abs'"
      right: FunctionExpression[47,73]
        body: BlockStatement[59,73]
          body: ReturnStatement[61,71]
            argument: Literal[68,70] value=99 raw="99"
  body[1]: ExpressionStatement[75,101]
    expression: CallExpression[75,100]
      callee: MemberExpression[75,86]
        object: Identifier[75,82] name="console"
        property: Identifier[83,86] name="log"
      arguments: CallExpression[87,99]
        callee: MemberExpression[87,95]
          object: Identifier[87,91] name="Math"
          property: Identifier[92,95] name="abs"
        arguments: UnaryExpression[96,98] prefix operator="-"
          argument: Literal[97,98] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis.Math[console.log("key"), "abs"] = function () {
  return 99;
};
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
globalThis.Math[console.log("key"),"abs"]=function(){return 99};console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
globalThis.Math[(console.log('key'), 'abs')] = function () { return 99; }; console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Math[console.log("key"),"abs"]=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Math[console.log("key"),"abs"]=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Math[console.log(`key`),`abs`]=function(){return 99},console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Math[console.log(`key`),`abs`]=function(){return 99},console.log(Math.abs(-1));
```
