## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[17,18] function[18,26] ([26,27] )[27,28] {[28,29] name[29,36] .[36,37] name[37,40] ([40,41] string[41,44|42,43]="r" )[44,45] ;[45,46] return[46,52] [[52,53] string[53,56|54,55]="z" ][56,57] }[57,58] ;[58,59] name[59,65] ([65,66] string[66,69|67,68]="x" )[69,70] ;[70,71] name[71,77] ([77,78] )[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: ExpressionStatement[0,59]
    expression: AssignmentExpression[0,58] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="RegExp"
      right: FunctionExpression[18,58]
        body: BlockStatement[28,58]
          body[0]: ExpressionStatement[29,46]
            expression: CallExpression[29,45]
              callee: MemberExpression[29,40]
                object: Identifier[29,36] name="console"
                property: Identifier[37,40] name="log"
              arguments: Literal[41,44] value="r" raw="\"r\""
          body[1]: ReturnStatement[46,57]
            argument: ArrayExpression[52,57]
              elements: Literal[53,56] value="z" raw="\"z\""
  body[1]: ExpressionStatement[59,71]
    expression: CallExpression[59,70]
      callee: Identifier[59,65] name="RegExp"
      arguments: Literal[66,69] value="x" raw="\"x\""
  body[2]: ExpressionStatement[71,79]
    expression: CallExpression[71,79]
      callee: Identifier[71,77] name="RegExp"
```

## prints {"mode":"beautify"}: code

```
globalThis.RegExp =
  function() {
    console.log("r");
    return ["z"];
  };
RegExp("x");
RegExp();
```

## prints {"mode":"minify"}: code

```
globalThis.RegExp=function(){console.log("r");return["z"]};RegExp("x");RegExp();
```

## prints {"mode":"minify","compress":{"pristineGlobals":true},"mangle":false}: code

```
globalThis.RegExp=function(){console.log("r");return["z"]},RegExp("x"),RegExp();
```

## prints {"mode":"copy"}: code

```
globalThis.RegExp=function(){console.log("r");return["z"]};RegExp("x");RegExp()
```
