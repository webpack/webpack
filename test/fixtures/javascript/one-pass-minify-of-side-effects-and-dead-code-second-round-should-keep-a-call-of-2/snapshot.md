## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,16] ;[16,17] name[17,18] .[18,19] name[19,25] =[25,26] function[26,34] ([34,35] )[35,36] {[36,37] name[37,44] .[44,45] name[45,48] ([48,49] string[49,52|50,51]="r" )[52,53] ;[53,54] return[54,60] [[60,61] string[61,64|62,63]="z" ][64,65] }[65,66] ;[66,67] name[67,73] ([73,74] string[74,77|75,76]="x" )[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="g"
      init: Identifier[6,16] name="globalThis"
  body[1]: ExpressionStatement[17,67]
    expression: AssignmentExpression[17,66] operator="="
      left: MemberExpression[17,25]
        object: Identifier[17,18] name="g"
        property: Identifier[19,25] name="RegExp"
      right: FunctionExpression[26,66]
        body: BlockStatement[36,66]
          body[0]: ExpressionStatement[37,54]
            expression: CallExpression[37,53]
              callee: MemberExpression[37,48]
                object: Identifier[37,44] name="console"
                property: Identifier[45,48] name="log"
              arguments: Literal[49,52] value="r" raw="\"r\""
          body[1]: ReturnStatement[54,65]
            argument: ArrayExpression[60,65]
              elements: Literal[61,64] value="z" raw="\"z\""
  body[2]: ExpressionStatement[67,78]
    expression: CallExpression[67,78]
      callee: Identifier[67,73] name="RegExp"
      arguments: Literal[74,77] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
var g = globalThis;
g.RegExp =
  function() {
    console.log("r");
    return ["z"];
  };
RegExp("x");
```

## prints {"mode":"minify"}: code

```
var g=globalThis;g.RegExp=function(){console.log("r");return["z"]};RegExp("x");
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
var g=globalThis;g.RegExp=function(){console.log("r");return["z"]},RegExp("x");
```

## prints {"mode":"copy"}: code

```
var g=globalThis;g.RegExp=function(){console.log("r");return["z"]};RegExp("x")
```
