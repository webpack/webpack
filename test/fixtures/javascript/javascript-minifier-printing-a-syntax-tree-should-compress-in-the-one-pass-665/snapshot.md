## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] string[3,14|4,13]="abcNaNdef" .[14,15] name[15,22] ([22,23] name[23,26] )[26,27] ,[27,28] ([28,29] +/-[29,30] name[30,38] )[38,39] .[39,40] name[40,48] ([48,49] )[49,50] ,[50,51] name[51,57] .[57,58] name[58,70] ([70,71] name[71,79] )[79,80] ,[80,81] name[81,89] ([89,90] +/-[90,91] name[91,99] )[99,100] ,[100,101] string[101,113|102,112]="a function" .[113,114] name[114,121] ([121,122] typeof[122,128] function[129,137] ([137,138] )[138,139] {[139,140] }[140,141] )[141,142] ][142,143] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body: ExpressionStatement[0,143]
    expression: AssignmentExpression[0,143] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,143]
        elements[0]: CallExpression[3,27]
          callee: MemberExpression[3,22]
            object: Literal[3,14] value="abcNaNdef" raw="\"abcNaNdef\""
            property: Identifier[15,22] name="indexOf"
          arguments: Identifier[23,26] name="NaN"
        elements[1]: CallExpression[28,50]
          callee: MemberExpression[28,48]
            object: UnaryExpression[29,38] prefix operator="-"
              argument: Identifier[30,38] name="Infinity"
            property: Identifier[40,48] name="toString"
        elements[2]: CallExpression[51,80]
          callee: MemberExpression[51,70]
            object: Identifier[51,57] name="String"
            property: Identifier[58,70] name="fromCharCode"
          arguments: Identifier[71,79] name="Infinity"
        elements[3]: CallExpression[81,100]
          callee: Identifier[81,89] name="isFinite"
          arguments: UnaryExpression[90,99] prefix operator="-"
            argument: Identifier[91,99] name="Infinity"
        elements[4]: CallExpression[101,142]
          callee: MemberExpression[101,121]
            object: Literal[101,113] value="a function" raw="\"a function\""
            property: Identifier[114,121] name="indexOf"
          arguments: UnaryExpression[122,141] prefix operator="typeof"
            argument: FunctionExpression[129,141]
              body: BlockStatement[139,141]
```

## prints {"mode":"beautify"}: code

```
x =
  [
    "abcNaNdef".indexOf(NaN),
    (-Infinity).toString(),
    String.fromCharCode(Infinity),
    isFinite(-Infinity),
    "a function".indexOf(typeof function() {})
  ];
```

## prints {"mode":"minify"}: code

```
x=["abcNaNdef".indexOf(NaN),(-Infinity).toString(),String.fromCharCode(Infinity),isFinite(-Infinity),"a function".indexOf(typeof function(){})];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[3,"-Infinity","\0",!1,2];
```

## prints {"mode":"copy"}: code

```
x=["abcNaNdef".indexOf(NaN),(-Infinity).toString(),String.fromCharCode(Infinity),isFinite(-Infinity),"a function".indexOf(typeof function(){})]
```
