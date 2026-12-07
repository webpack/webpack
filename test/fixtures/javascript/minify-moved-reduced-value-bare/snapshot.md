## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,32] ([32,33] name[33,41] ,[41,42] name[43,47] )[47,48] {[49,50] var[53,56] name[57,68] =[69,70] name[71,79] .[79,80] name[80,89] ==/!=/===/!==[90,93] name[94,98] ;[98,99] return[102,108] name[109,120] ;[120,121] }[123,124] function[126,134] name[135,142] ([142,143] name[143,151] ,[151,152] name[153,157] ,[157,158] name[159,164] )[164,165] {[166,167] name[170,178] ([178,179] name[179,184] ,[184,185] name[186,194] )[194,195] ;[195,196] return[199,205] name[206,213] ([213,214] name[214,222] ,[222,223] name[224,228] )[228,229] ;[229,230] }[232,233] name[235,241] .[241,242] name[242,249] =[250,251] function[252,260] ([261,262] name[262,267] )[267,268] {[269,270] var[273,276] name[277,285] =[286,287] name[288,293] .[293,294] name[294,303] ;[303,304] var[307,310] name[311,315] =[316,317] name[318,323] .[323,324] name[324,337] ;[337,338] if[341,343] ([344,345] name[345,352] ([352,353] name[353,361] ,[361,362] name[363,367] ,[367,368] name[369,374] )[374,375] )[375,376] {[377,378] name[382,386] ([386,387] name[387,395] ,[395,396] name[397,401] )[401,402] ;[402,403] }[406,407] }[409,410] ;[410,411] }[412,413] )[413,414] ([414,415] )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body: ExpressionStatement[0,417]
    expression: CallExpression[0,416]
      callee: FunctionExpression[1,413]
        body: BlockStatement[13,413]
          body[0]: FunctionDeclaration[16,124]
            id: Identifier[25,32] name="differs"
            params[0]: Identifier[33,41] name="textNode"
            params[1]: Identifier[43,47] name="text"
            body: BlockStatement[49,124]
              body[0]: VariableDeclaration[53,99] kind="var"
                declarations: VariableDeclarator[57,98]
                  id: Identifier[57,68] name="isDifferent"
                  init: BinaryExpression[71,98] operator="!=="
                    left: MemberExpression[71,89]
                      object: Identifier[71,79] name="textNode"
                      property: Identifier[80,89] name="nodeValue"
                    right: Identifier[94,98] name="text"
              body[1]: ReturnStatement[102,121]
                argument: Identifier[109,120] name="isDifferent"
          body[1]: FunctionDeclaration[126,233]
            id: Identifier[135,142] name="hydrate"
            params[0]: Identifier[143,151] name="textNode"
            params[1]: Identifier[153,157] name="text"
            params[2]: Identifier[159,164] name="fiber"
            body: BlockStatement[166,233]
              body[0]: ExpressionStatement[170,196]
                expression: CallExpression[170,195]
                  callee: Identifier[170,178] name="precache"
                  arguments[0]: Identifier[179,184] name="fiber"
                  arguments[1]: Identifier[186,194] name="textNode"
              body[1]: ReturnStatement[199,230]
                argument: CallExpression[206,229]
                  callee: Identifier[206,213] name="differs"
                  arguments[0]: Identifier[214,222] name="textNode"
                  arguments[1]: Identifier[224,228] name="text"
          body[2]: ExpressionStatement[235,411]
            expression: AssignmentExpression[235,410] operator="="
              left: MemberExpression[235,249]
                object: Identifier[235,241] name="module"
                property: Identifier[242,249] name="exports"
              right: FunctionExpression[252,410]
                params: Identifier[262,267] name="fiber"
                body: BlockStatement[269,410]
                  body[0]: VariableDeclaration[273,304] kind="var"
                    declarations: VariableDeclarator[277,303]
                      id: Identifier[277,285] name="textNode"
                      init: MemberExpression[288,303]
                        object: Identifier[288,293] name="fiber"
                        property: Identifier[294,303] name="stateNode"
                  body[1]: VariableDeclaration[307,338] kind="var"
                    declarations: VariableDeclarator[311,337]
                      id: Identifier[311,315] name="text"
                      init: MemberExpression[318,337]
                        object: Identifier[318,323] name="fiber"
                        property: Identifier[324,337] name="memoizedProps"
                  body[2]: IfStatement[341,407]
                    test: CallExpression[345,375]
                      callee: Identifier[345,352] name="hydrate"
                      arguments[0]: Identifier[353,361] name="textNode"
                      arguments[1]: Identifier[363,367] name="text"
                      arguments[2]: Identifier[369,374] name="fiber"
                    consequent: BlockStatement[377,407]
                      body: ExpressionStatement[382,403]
                        expression: CallExpression[382,402]
                          callee: Identifier[382,386] name="warn"
                          arguments[0]: Identifier[387,395] name="textNode"
                          arguments[1]: Identifier[397,401] name="text"
```

## prints {"mode":"minify"}: code

```
(function(){function differs(textNode,text){var isDifferent=textNode.nodeValue!==text;return isDifferent}function hydrate(textNode,text,fiber){precache(fiber,textNode);return differs(textNode,text)}module.exports=function(fiber){var textNode=fiber.stateNode;var text=fiber.memoizedProps;if(hydrate(textNode,text,fiber)){warn(textNode,text)}}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
module.exports=function(fiber){var textNode=fiber.stateNode,text=fiber.memoizedProps;if(precache(fiber,textNode),textNode.nodeValue!==text)warn(textNode,text)};
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
module.exports=function(fiber){var textNode=fiber.stateNode,text=fiber.memoizedProps;if(precache(fiber,textNode),textNode.nodeValue!==text)warn(textNode,text)};
```
