## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,14] ;[14,15] do[15,17] {[17,18] name[18,21] name[22,27] =[27,28] num[28,29] ;[29,30] name[30,34] =[34,35] ([35,36] )[36,37] =>[37,39] name[39,44] ;[44,45] continue[45,53] }[53,54] while[54,59] ([59,60] false[60,65] )[65,66] ;[66,67] name[67,74] .[74,75] name[75,78] ([78,79] name[79,83] ([83,84] )[84,85] ,[85,86] typeof[86,92] name[93,98] )[98,99] ;[99,100] }[100,101] )[101,102] ([102,103] )[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body: ExpressionStatement[0,104]
    expression: CallExpression[0,104]
      callee: ArrowFunctionExpression[1,101]
        body: BlockStatement[5,101]
          body[0]: VariableDeclaration[6,15] kind="let"
            declarations: VariableDeclarator[10,14]
              id: Identifier[10,14] name="read"
          body[1]: DoWhileStatement[15,67]
            body: BlockStatement[17,54]
              body[0]: VariableDeclaration[18,30] kind="let"
                declarations: VariableDeclarator[22,29]
                  id: Identifier[22,27] name="value"
                  init: Literal[28,29] value=2 raw="2"
              body[1]: ExpressionStatement[30,45]
                expression: AssignmentExpression[30,44] operator="="
                  left: Identifier[30,34] name="read"
                  right: ArrowFunctionExpression[35,44] expression
                    body: Identifier[39,44] name="value"
              body[2]: ContinueStatement[45,53]
            test: Literal[60,65] value=false raw="false"
          body[2]: ExpressionStatement[67,100]
            expression: CallExpression[67,99]
              callee: MemberExpression[67,78]
                object: Identifier[67,74] name="console"
                property: Identifier[75,78] name="log"
              arguments[0]: CallExpression[79,85]
                callee: Identifier[79,83] name="read"
              arguments[1]: UnaryExpression[86,98] prefix operator="typeof"
                argument: Identifier[93,98] name="value"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let read;
    do {
      let value = 2;
      read = () => value;
      continue;
    } while (false);
    console.log(read(), typeof value);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let read;do{let value=2;read=()=>value;continue}while(false);console.log(read(),typeof value)})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
{let read;read=()=>2,console.log(read(),typeof value)}
```

## prints {"mode":"copy"}: code

```
(()=>{let read;do{let value=2;read=()=>value;continue}while(false);console.log(read(),typeof value);})()

```
