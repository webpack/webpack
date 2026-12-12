## tokenizes: tokens

```
[[0,1] name[1,7] .[7,8] name[8,14] ][14,15] =[15,16] [[16,17] function[17,25] ([25,26] )[26,27] {[27,28] return[28,34] [[35,36] string[36,39|37,38]="w" ][39,40] }[40,41] ][41,42] ;[42,43] name[43,50] .[50,51] name[51,54] ([54,55] name[55,61] .[61,62] name[62,66] ([66,67] {[67,68] name[68,69] :[69,70] num[70,71] ,[71,72] name[72,73] :[73,74] num[74,75] }[75,76] )[76,77] .[77,78] name[78,82] ([82,83] )[83,84] ,[84,85] name[86,92] .[92,93] name[93,99] ([99,100] {[100,101] name[101,102] :[102,103] num[103,104] }[104,105] )[105,106] .[106,107] name[107,111] ([111,112] )[112,113] ,[113,114] name[115,121] .[121,122] name[122,129] ([129,130] {[130,131] name[131,132] :[132,133] num[133,134] }[134,135] )[135,136] .[136,137] name[137,141] ([141,142] )[142,143] )[143,144] ;[144,145] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body[0]: ExpressionStatement[0,43]
    expression: AssignmentExpression[0,42] operator="="
      left: ArrayPattern[0,15]
        elements: MemberExpression[1,14]
          object: Identifier[1,7] name="Object"
          property: Identifier[8,14] name="values"
      right: ArrayExpression[16,42]
        elements: FunctionExpression[17,41]
          body: BlockStatement[27,41]
            body: ReturnStatement[28,40]
              argument: ArrayExpression[35,40]
                elements: Literal[36,39] value="w" raw="'w'"
  body[1]: ExpressionStatement[43,145]
    expression: CallExpression[43,144]
      callee: MemberExpression[43,54]
        object: Identifier[43,50] name="console"
        property: Identifier[51,54] name="log"
      arguments[0]: CallExpression[55,84]
        callee: MemberExpression[55,82]
          object: CallExpression[55,77]
            callee: MemberExpression[55,66]
              object: Identifier[55,61] name="Object"
              property: Identifier[62,66] name="keys"
            arguments: ObjectExpression[67,76]
              properties[0]: Property[68,71] kind="init"
                key: Identifier[68,69] name="a"
                value: Literal[70,71] value=1 raw="1"
              properties[1]: Property[72,75] kind="init"
                key: Identifier[72,73] name="b"
                value: Literal[74,75] value=2 raw="2"
          property: Identifier[78,82] name="join"
      arguments[1]: CallExpression[86,113]
        callee: MemberExpression[86,111]
          object: CallExpression[86,106]
            callee: MemberExpression[86,99]
              object: Identifier[86,92] name="Object"
              property: Identifier[93,99] name="values"
            arguments: ObjectExpression[100,105]
              properties: Property[101,104] kind="init"
                key: Identifier[101,102] name="a"
                value: Literal[103,104] value=3 raw="3"
          property: Identifier[107,111] name="join"
      arguments[2]: CallExpression[115,143]
        callee: MemberExpression[115,141]
          object: CallExpression[115,136]
            callee: MemberExpression[115,129]
              object: Identifier[115,121] name="Object"
              property: Identifier[122,129] name="entries"
            arguments: ObjectExpression[130,135]
              properties: Property[131,134] kind="init"
                key: Identifier[131,132] name="c"
                value: Literal[133,134] value=4 raw="4"
          property: Identifier[137,141] name="join"
```

## prints {"mode":"beautify"}: code

```
[Object.values] =
  [
    function() {
      return ["w"];
    }
  ];
console.log(
  Object.keys({ a: 1, b: 2 }).join(),
  Object.values({ a: 3 }).join(),
  Object.entries({ c: 4 }).join()
);
```

## prints {"mode":"minify"}: code

```
[Object.values]=[function(){return["w"]}];console.log(Object.keys({a:1,b:2}).join(),Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
[Object.values]=[function(){return["w"]}],console.log("a,b",Object.values({a:3}).join(),Object.entries({c:4}).join());
```

## prints {"mode":"copy"}: code

```
[Object.values]=[function(){return ['w']}];console.log(Object.keys({a:1,b:2}).join(), Object.values({a:3}).join(), Object.entries({c:4}).join());
```
