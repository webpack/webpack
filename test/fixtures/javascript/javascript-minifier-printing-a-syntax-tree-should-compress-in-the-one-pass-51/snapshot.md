## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[14,20] [[21,22] name[22,31] ,[31,32] function[33,41] ([41,42] name[42,43] =[44,45] name[46,55] )[55,56] {[56,57] return[58,64] name[65,66] }[67,68] ,[68,69] {[70,71] name[72,73] :[73,74] name[75,84] }[85,86] ,[86,87] {[88,89] name[90,99] }[100,101] ][101,102] }[103,104] var[105,108] name[109,110] =[111,112] name[113,122] ;[122,123] ([124,125] {[125,126] name[127,128] :[128,129] name[130,131] }[132,133] =[134,135] name[136,137] )[137,138] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: FunctionDeclaration[0,104]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,104]
      body: ReturnStatement[14,102]
        argument: ArrayExpression[21,102]
          elements[0]: Identifier[22,31] name="undefined"
          elements[1]: FunctionExpression[33,68]
            params: AssignmentPattern[42,55]
              left: Identifier[42,43] name="a"
              right: Identifier[46,55] name="undefined"
            body: BlockStatement[56,68]
              body: ReturnStatement[58,66]
                argument: Identifier[65,66] name="a"
          elements[2]: ObjectExpression[70,86]
            properties: Property[72,84] kind="init"
              key: Identifier[72,73] name="k"
              value: Identifier[75,84] name="undefined"
          elements[3]: ObjectExpression[88,101]
            properties: Property[90,99] shorthand kind="init"
              key: Identifier[90,99] name="undefined"
              value: Identifier[90,99] name="undefined"
  body[1]: VariableDeclaration[105,123] kind="var"
    declarations: VariableDeclarator[109,122]
      id: Identifier[109,110] name="v"
      init: Identifier[113,122] name="undefined"
  body[2]: ExpressionStatement[124,138]
    expression: AssignmentExpression[125,137] operator="="
      left: ObjectPattern[125,133]
        properties: Property[127,131] kind="init"
          key: Identifier[127,128] name="k"
          value: Identifier[130,131] name="v"
      right: Identifier[136,137] name="o"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return [
    undefined,
    function (a = undefined) {
      return a;
    },
    { k: undefined },
    { undefined: undefined }
  ];
}
var v = undefined;
({ k: v } = o);
```

## prints {"mode":"minify"}: code

```
function f(){return[undefined,function(a=undefined){return a},{k:undefined},{undefined:undefined}]}var v=undefined;({k:v}=o);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return[void 0,function(n=void 0){return n},{k:void 0},{undefined:void 0}]}var v=void 0;({k:v}=o);
```

## prints {"mode":"copy"}: code

```
function f(){ return [undefined, function(a = undefined){ return a }, { k: undefined }, { undefined }] } var v = undefined; ({ k: v } = o)
```
