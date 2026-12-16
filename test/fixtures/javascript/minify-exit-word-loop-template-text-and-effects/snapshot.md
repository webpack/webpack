## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ;[19,20] do[20,22] {[22,23] name[23,29] .[29,30] name[30,34] ([34,35] `[35,36] template[36,45] ${[45,47] name[47,53] .[53,54] name[54,58] ([58,59] string[59,66|60,65]="value" )[66,67] }[67,68] template[68,74] `[74,75] )[75,76] ;[76,77] continue[77,85] }[85,86] while[86,91] ([91,92] false[92,97] )[97,98] ;[98,99] name[99,106] .[106,107] name[107,110] ([110,111] name[111,117] .[117,118] name[118,122] ([122,123] string[123,126|124,125]="|" )[126,127] )[127,128] ;[128,129] }[129,130] )[130,131] ([131,132] )[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body: ExpressionStatement[0,133]
    expression: CallExpression[0,133]
      callee: ArrowFunctionExpression[1,130]
        body: BlockStatement[5,130]
          body[0]: VariableDeclaration[6,20] kind="let"
            declarations: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
          body[1]: DoWhileStatement[20,99]
            body: BlockStatement[22,86]
              body[0]: ExpressionStatement[23,77]
                expression: CallExpression[23,76]
                  callee: MemberExpression[23,34]
                    object: Identifier[23,29] name="events"
                    property: Identifier[30,34] name="push"
                  arguments: TemplateLiteral[35,75]
                    quasis[0]: TemplateElement[36,45] value={"raw":"continue ","cooked":"continue "}
                    quasis[1]: TemplateElement[68,74] value={"raw":" break","cooked":" break"} tail
                    expressions: CallExpression[47,67]
                      callee: MemberExpression[47,58]
                        object: Identifier[47,53] name="events"
                        property: Identifier[54,58] name="push"
                      arguments: Literal[59,66] value="value" raw="'value'"
              body[1]: ContinueStatement[77,85]
            test: Literal[92,97] value=false raw="false"
          body[2]: ExpressionStatement[99,129]
            expression: CallExpression[99,128]
              callee: MemberExpression[99,110]
                object: Identifier[99,106] name="console"
                property: Identifier[107,110] name="log"
              arguments: CallExpression[111,127]
                callee: MemberExpression[111,122]
                  object: Identifier[111,117] name="events"
                  property: Identifier[118,122] name="join"
                arguments: Literal[123,126] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [];
    do {
      events.push(`continue ${events.push("value")} break`);
      continue;
    } while (false);
    console.log(events.join("|"));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[];do{events.push(`continue ${events.push("value")} break`);continue}while(false);console.log(events.join("|"))})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
{let events=[];events.push(`continue ${events.push(`value`)} break`),console.log(events.join(`|`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[];do{events.push(`continue ${events.push('value')} break`);continue}while(false);console.log(events.join('|'));})()

```
