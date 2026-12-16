## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] do[20,22] {[22,23] name[23,29] .[29,30] name[30,34] ([34,35] string[35,65|36,64]="say \"continue\" and \\break" )[65,66] ;[66,67] continue[67,75] }[75,76] while[76,81] ([81,82] false[82,87] )[87,88] ;[88,89] name[89,96] .[96,97] name[97,100] ([100,101] name[101,107] .[107,108] name[108,112] ([112,113] string[113,116|114,115]="|" )[116,117] )[117,118] ;[118,119] }[119,120] )[120,121] ([121,122] )[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body: ExpressionStatement[0,123]
    expression: CallExpression[0,123]
      callee: ArrowFunctionExpression[1,120]
        body: BlockStatement[5,120]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: DoWhileStatement[20,89]
            body: BlockStatement[22,76]
              body[0]: ExpressionStatement[23,67]
                expression: CallExpression[23,66]
                  callee: MemberExpression[23,34]
                    object: Identifier[23,29] name="events"
                    property: Identifier[30,34] name="push"
                  arguments: Literal[35,65] value="say \"continue\" and \\break" raw="\"say \\\"continue\\\" and \\\\break\""
              body[1]: ContinueStatement[67,75]
            test: Literal[82,87] value=false raw="false"
          body[2]: ExpressionStatement[89,119]
            expression: CallExpression[89,118]
              callee: MemberExpression[89,100]
                object: Identifier[89,96] name="console"
                property: Identifier[97,100] name="log"
              arguments: CallExpression[101,117]
                callee: MemberExpression[101,112]
                  object: Identifier[101,107] name="events"
                  property: Identifier[108,112] name="join"
                arguments: Literal[113,116] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    do {
      events.push('say "continue" and \\break');
      continue;
    } while (false);
    console.log(events.join("|"));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];do{events.push('say "continue" and \\break');continue}while(false);console.log(events.join("|"))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
{let events=[];events.push(`say "continue" and \\break`),console.log(events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];do{events.push("say \"continue\" and \\break");continue}while(false);console.log(events.join('|'));})()

```
