## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] )[22,23] {[24,25] var[27,30] [[31,32] ][32,33] =[34,35] name[36,42] ;[42,43] ([45,46] {[46,47] }[47,48] =[49,50] {[51,52] }[52,53] )[53,54] ;[54,55] }[56,57] name[58,64] ([64,65] {[65,66] [[68,69] name[69,75] .[75,76] name[76,84] ][84,85] ([85,86] )[86,87] {[88,89] name[92,99] .[99,100] name[100,103] ([103,104] string[104,110|105,109]="open" )[110,111] ;[111,112] return[115,121] [[122,123] ][123,124] [[124,125] name[125,131] .[131,132] name[132,140] ][140,141] ([141,142] )[142,143] ;[143,144] }[146,147] }[148,149] )[149,150] ;[150,151] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,15] name="unpack"
    params: Identifier[16,22] name="source"
    body: BlockStatement[24,57]
      body[0]: VariableDeclaration[27,43] kind="var"
        declarations: VariableDeclarator[31,42]
          id: ArrayPattern[31,33]
          init: Identifier[36,42] name="source"
      body[1]: ExpressionStatement[45,55]
        expression: AssignmentExpression[46,53] operator="="
          left: ObjectPattern[46,48]
          right: ObjectExpression[51,53]
  body[1]: ExpressionStatement[58,151]
    expression: CallExpression[58,150]
      callee: Identifier[58,64] name="unpack"
      arguments: ObjectExpression[65,149]
        properties: Property[68,147] computed method kind="init"
          key: MemberExpression[69,84]
            object: Identifier[69,75] name="Symbol"
            property: Identifier[76,84] name="iterator"
          value: FunctionExpression[85,147]
            body: BlockStatement[88,147]
              body[0]: ExpressionStatement[92,112]
                expression: CallExpression[92,111]
                  callee: MemberExpression[92,103]
                    object: Identifier[92,99] name="console"
                    property: Identifier[100,103] name="log"
                  arguments: Literal[104,110] value="open" raw="\"open\""
              body[1]: ReturnStatement[115,144]
                argument: CallExpression[122,143]
                  callee: MemberExpression[122,141] computed
                    object: ArrayExpression[122,124]
                    property: MemberExpression[125,140]
                      object: Identifier[125,131] name="Symbol"
                      property: Identifier[132,140] name="iterator"
```

## prints {"mode":"beautify"}: code

```
function unpack(source) {
  var [] = source;
  ({} = {});
}
unpack({
  [Symbol.iterator]() {
    console.log("open");
    return [][Symbol.iterator]();
  },
});
```

## prints {"mode":"minify"}: code

```
function unpack(source){var[]=source;({}={})}unpack({[Symbol.iterator](){console.log("open");return[][Symbol.iterator]()}});
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
function unpack(o){var[]=o}unpack({[Symbol.iterator]:()=>(console.log("open"),[][Symbol.iterator]())});
```

## prints {"mode":"copy"}: code

```
function unpack(source) {
	var [] = source;
	({} = {});
}
unpack({
	[Symbol.iterator]() {
		console.log("open");
		return [][Symbol.iterator]();
	}
});

```
