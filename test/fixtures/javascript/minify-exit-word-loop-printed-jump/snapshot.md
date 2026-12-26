## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[18,19] var[19,22] name[23,29] =[29,30] [[30,31] ][31,32] ;[32,33] do[33,35] {[35,36] if[36,38] ([38,39] name[39,43] )[43,44] continue[44,52] ;[52,53] name[53,59] .[59,60] name[60,64] ([64,65] string[65,71|66,70]="work" )[71,72] }[72,73] while[73,78] ([78,79] false[79,84] )[84,85] ;[85,86] name[86,92] .[92,93] name[93,97] ([97,98] string[98,104|99,103]="tail" )[104,105] ;[105,106] return[106,112] name[113,119] .[119,120] name[120,124] ([124,125] string[125,128|126,127]="|" )[128,129] }[129,130] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body: FunctionDeclaration[0,130]
    id: Identifier[9,12] name="run"
    params: Identifier[13,17] name="flag"
    body: BlockStatement[18,130]
      body[0]: VariableDeclaration[19,33] kind="var"
        declarations: VariableDeclarator[23,32]
          id: Identifier[23,29] name="events"
          init: ArrayExpression[30,32]
      body[1]: DoWhileStatement[33,86]
        body: BlockStatement[35,73]
          body[0]: IfStatement[36,53]
            test: Identifier[39,43] name="flag"
            consequent: ContinueStatement[44,53]
          body[1]: ExpressionStatement[53,72]
            expression: CallExpression[53,72]
              callee: MemberExpression[53,64]
                object: Identifier[53,59] name="events"
                property: Identifier[60,64] name="push"
              arguments: Literal[65,71] value="work" raw="\"work\""
        test: Literal[79,84] value=false raw="false"
      body[2]: ExpressionStatement[86,106]
        expression: CallExpression[86,105]
          callee: MemberExpression[86,97]
            object: Identifier[86,92] name="events"
            property: Identifier[93,97] name="push"
          arguments: Literal[98,104] value="tail" raw="\"tail\""
      body[3]: ReturnStatement[106,129]
        argument: CallExpression[113,129]
          callee: MemberExpression[113,124]
            object: Identifier[113,119] name="events"
            property: Identifier[120,124] name="join"
          arguments: Literal[125,128] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
function run(flag) {
  var events = [];
  do {
    if (flag) continue;
    events.push("work");
  } while (false);
  events.push("tail");
  return events.join("|");
}
```

## prints {"mode":"minify"}: code

```
function run(flag){var events=[];do{if(flag)continue;events.push("work")}while(false);events.push("tail");return events.join("|")}
```

## prints {"mode":"minify","ecma":2020,"module":false,"compress":{},"mangle":false}: code

```
function run(flag){var events=[];return flag||events.push(`work`),events.push(`tail`),events.join(`|`)}
```

## prints {"mode":"copy"}: code

```
function run(flag){var events=[];do{if(flag)continue;events.push("work")}while(false);events.push("tail");return events.join("|")}

```
