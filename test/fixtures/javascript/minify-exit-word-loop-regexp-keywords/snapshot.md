## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] do[20,22] {[22,23] name[23,29] .[29,30] name[30,34] ([34,35] regexp[35,51|36,50]=/break|continue/ .[51,52] name[52,56] ([56,57] string[57,67|58,66]="continue" )[67,68] )[68,69] ;[69,70] continue[70,78] }[78,79] while[79,84] ([84,85] false[85,90] )[90,91] ;[91,92] name[92,99] .[99,100] name[100,103] ([103,104] name[104,110] .[110,111] name[111,115] ([115,116] string[116,119|117,118]="|" )[119,120] )[120,121] ;[121,122] }[122,123] )[123,124] ([124,125] )[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: ExpressionStatement[0,126]
    expression: CallExpression[0,126]
      callee: ArrowFunctionExpression[1,123]
        body: BlockStatement[5,123]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: DoWhileStatement[20,92]
            body: BlockStatement[22,79]
              body[0]: ExpressionStatement[23,70]
                expression: CallExpression[23,69]
                  callee: MemberExpression[23,34]
                    object: Identifier[23,29] name="events"
                    property: Identifier[30,34] name="push"
                  arguments: CallExpression[35,68]
                    callee: MemberExpression[35,56]
                      object: Literal[35,51] raw="/break|continue/"
                      property: Identifier[52,56] name="test"
                    arguments: Literal[57,67] value="continue" raw="'continue'"
              body[1]: ContinueStatement[70,78]
            test: Literal[85,90] value=false raw="false"
          body[2]: ExpressionStatement[92,122]
            expression: CallExpression[92,121]
              callee: MemberExpression[92,103]
                object: Identifier[92,99] name="console"
                property: Identifier[100,103] name="log"
              arguments: CallExpression[104,120]
                callee: MemberExpression[104,115]
                  object: Identifier[104,110] name="events"
                  property: Identifier[111,115] name="join"
                arguments: Literal[116,119] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    do {
      events.push(/break|continue/.test("continue"));
      continue;
    } while (false);
    console.log(events.join("|"));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];do{events.push(/break|continue/.test("continue"));continue}while(false);console.log(events.join("|"))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
{let events=[];events.push(/break|continue/.test(`continue`)),console.log(events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];do{events.push(/break|continue/.test('continue'));continue}while(false);console.log(events.join('|'));})()

```
