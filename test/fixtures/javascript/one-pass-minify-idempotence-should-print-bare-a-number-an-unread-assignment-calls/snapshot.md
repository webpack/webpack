## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] ;[18,19] return[19,25] ([25,26] name[26,27] =[27,28] num[28,29] )[29,30] ([30,31] )[31,32] }[32,33] try[33,36] {[36,37] name[37,38] ([38,39] )[39,40] }[40,41] catch[41,46] ([46,47] name[47,48] )[48,49] {[49,50] name[50,57] .[57,58] name[58,61] ([61,62] name[62,63] instanceof[64,74] name[75,84] )[84,85] }[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,33]
      body[0]: VariableDeclaration[13,19] kind="var"
        declarations: VariableDeclarator[17,18]
          id: Identifier[17,18] name="a"
      body[1]: ReturnStatement[19,32]
        argument: CallExpression[25,32]
          callee: AssignmentExpression[26,29] operator="="
            left: Identifier[26,27] name="a"
            right: Literal[28,29] value=2 raw="2"
  body[1]: TryStatement[33,86]
    block: BlockStatement[36,41]
      body: ExpressionStatement[37,40]
        expression: CallExpression[37,40]
          callee: Identifier[37,38] name="g"
    handler: CatchClause[41,86]
      param: Identifier[47,48] name="e"
      body: BlockStatement[49,86]
        body: ExpressionStatement[50,85]
          expression: CallExpression[50,85]
            callee: MemberExpression[50,61]
              object: Identifier[50,57] name="console"
              property: Identifier[58,61] name="log"
            arguments: BinaryExpression[62,84] operator="instanceof"
              left: Identifier[62,63] name="e"
              right: Identifier[75,84] name="TypeError"
```

## prints {"mode":"beautify"}: code

```
function g() {
  var a;
  return (a = 2)();
}
try {
  g();
} catch (e) {
  console.log(e instanceof TypeError);
}
```

## prints {"mode":"minify"}: code

```
function g(){var a;return(a=2)()}try{g()}catch(e){console.log(e instanceof TypeError)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(){return 2()}try{g()}catch(e){console.log(e instanceof TypeError)}
```

## prints {"mode":"copy"}: code

```
function g(){var a;return(a=2)()}try{g()}catch(e){console.log(e instanceof TypeError)}
```
