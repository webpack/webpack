## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] .[17,18] name[18,22] =[22,23] function[23,31] ([31,32] )[32,33] {[33,34] name[34,41] .[41,42] name[42,45] ([45,46] string[46,49|47,48]="r" )[49,50] ;[50,51] return[51,57] [[57,58] string[58,61|59,60]="z" ][61,62] }[62,63] ;[63,64] name[64,71] .[71,72] name[72,75] ([75,76] name[76,82] .[82,83] name[83,87] ([87,88] {[88,89] name[89,90] :[90,91] num[91,92] }[92,93] )[93,94] )[94,95] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: ExpressionStatement[0,64]
    expression: AssignmentExpression[0,63] operator="="
      left: MemberExpression[0,22]
        object: MemberExpression[0,17]
          object: Identifier[0,10] name="globalThis"
          property: Identifier[11,17] name="Object"
        property: Identifier[18,22] name="keys"
      right: FunctionExpression[23,63]
        body: BlockStatement[33,63]
          body[0]: ExpressionStatement[34,51]
            expression: CallExpression[34,50]
              callee: MemberExpression[34,45]
                object: Identifier[34,41] name="console"
                property: Identifier[42,45] name="log"
              arguments: Literal[46,49] value="r" raw="\"r\""
          body[1]: ReturnStatement[51,62]
            argument: ArrayExpression[57,62]
              elements: Literal[58,61] value="z" raw="\"z\""
  body[1]: ExpressionStatement[64,95]
    expression: CallExpression[64,95]
      callee: MemberExpression[64,75]
        object: Identifier[64,71] name="console"
        property: Identifier[72,75] name="log"
      arguments: CallExpression[76,94]
        callee: MemberExpression[76,87]
          object: Identifier[76,82] name="Object"
          property: Identifier[83,87] name="keys"
        arguments: ObjectExpression[88,93]
          properties: Property[89,92] kind="init"
            key: Identifier[89,90] name="a"
            value: Literal[91,92] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis.Object.keys =
  function() {
    console.log("r");
    return ["z"];
  };
console.log(Object.keys({ a: 1 }));
```

## prints {"mode":"minify"}: code

```
globalThis.Object.keys=function(){console.log("r");return["z"]};console.log(Object.keys({a:1}));
```

## prints {"mode":"minify","compress":{"pristineGlobals":true},"mangle":false}: code

```
globalThis.Object.keys=function(){console.log("r");return["z"]},console.log(Object.keys({a:1}));
```

## prints {"mode":"copy"}: code

```
globalThis.Object.keys=function(){console.log("r");return["z"]};console.log(Object.keys({a:1}))
```
