## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,21] )[21,22] {[23,24] name[25,35] .[35,36] name[36,40] .[40,41] name[41,44] =[45,46] function[47,55] ([56,57] )[57,58] {[59,60] return[61,67] num[68,70] ;[70,71] }[72,73] ;[73,74] name[75,82] .[82,83] name[83,86] ([86,87] name[87,91] .[91,92] name[92,95] ([95,96] +/-[96,97] num[97,98] )[98,99] ,[99,100] name[101,111] .[111,112] name[112,116] .[116,117] name[117,120] ([120,121] +/-[121,122] num[122,123] )[123,124] )[124,125] ;[125,126] }[127,128] )[128,129] ([129,130] {[130,131] name[132,136] :[136,137] {[138,139] }[139,140] }[141,142] )[142,143] ;[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body: ExpressionStatement[0,144]
    expression: CallExpression[0,143]
      callee: FunctionExpression[1,128]
        params: Identifier[11,21] name="globalThis"
        body: BlockStatement[23,128]
          body[0]: ExpressionStatement[25,74]
            expression: AssignmentExpression[25,73] operator="="
              left: MemberExpression[25,44]
                object: MemberExpression[25,40]
                  object: Identifier[25,35] name="globalThis"
                  property: Identifier[36,40] name="Math"
                property: Identifier[41,44] name="abs"
              right: FunctionExpression[47,73]
                body: BlockStatement[59,73]
                  body: ReturnStatement[61,71]
                    argument: Literal[68,70] value=99 raw="99"
          body[1]: ExpressionStatement[75,126]
            expression: CallExpression[75,125]
              callee: MemberExpression[75,86]
                object: Identifier[75,82] name="console"
                property: Identifier[83,86] name="log"
              arguments[0]: CallExpression[87,99]
                callee: MemberExpression[87,95]
                  object: Identifier[87,91] name="Math"
                  property: Identifier[92,95] name="abs"
                arguments: UnaryExpression[96,98] prefix operator="-"
                  argument: Literal[97,98] value=1 raw="1"
              arguments[1]: CallExpression[101,124]
                callee: MemberExpression[101,120]
                  object: MemberExpression[101,116]
                    object: Identifier[101,111] name="globalThis"
                    property: Identifier[112,116] name="Math"
                  property: Identifier[117,120] name="abs"
                arguments: UnaryExpression[121,123] prefix operator="-"
                  argument: Literal[122,123] value=1 raw="1"
      arguments: ObjectExpression[130,142]
        properties: Property[132,140] kind="init"
          key: Identifier[132,136] name="Math"
          value: ObjectExpression[138,140]
```

## prints {"mode":"beautify"}: code

```
(
  function (globalThis) {
    globalThis.Math.abs = function () {
      return 99;
    };
    console.log(Math.abs(-1), globalThis.Math.abs(-1));
  }
)({ Math: {} });
```

## prints {"mode":"minify"}: code

```
(function(globalThis){globalThis.Math.abs=function(){return 99};console.log(Math.abs(-1),globalThis.Math.abs(-1))})({Math:{}});
```

## prints {"mode":"copy"}: code

```
(function (globalThis) { globalThis.Math.abs = function () { return 99; }; console.log(Math.abs(-1), globalThis.Math.abs(-1)); })({ Math: {} });

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
!function(globalThis){globalThis.Math.abs=function(){return 99},console.log(1,globalThis.Math.abs(-1))}({Math:{}});
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
!function(a){a.Math.abs=function(){return 99},console.log(1,a.Math.abs(-1))}({Math:{}});
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
!function(globalThis){globalThis.Math.abs=function(){return 99},console.log(1,globalThis.Math.abs(-1))}({Math:{}});
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
!function(a){a.Math.abs=function(){return 99},console.log(1,a.Math.abs(-1))}({Math:{}});
```
