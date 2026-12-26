## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[14,15] var[15,18] name[19,25] =[25,26] [[26,27] ][27,28] ;[28,29] do[29,31] {[31,32] name[32,38] .[38,39] name[39,43] ([43,44] string[44,54|45,53]="continue" )[54,55] ;[55,56] continue[56,64] }[64,65] while[65,70] ([70,71] false[71,76] )[76,77] ;[77,78] return[78,84] name[85,91] .[91,92] name[92,96] ([96,97] string[97,100|98,99]="|" )[100,101] }[101,102] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body: FunctionDeclaration[0,102]
    id: Identifier[9,12] name="run"
    body: BlockStatement[14,102]
      body[0]: VariableDeclaration[15,29] kind="var"
        declarations: VariableDeclarator[19,28]
          id: Identifier[19,25] name="events"
          init: ArrayExpression[26,28]
      body[1]: DoWhileStatement[29,78]
        body: BlockStatement[31,65]
          body[0]: ExpressionStatement[32,56]
            expression: CallExpression[32,55]
              callee: MemberExpression[32,43]
                object: Identifier[32,38] name="events"
                property: Identifier[39,43] name="push"
              arguments: Literal[44,54] value="continue" raw="\"continue\""
          body[1]: ContinueStatement[56,64]
        test: Literal[71,76] value=false raw="false"
      body[2]: ReturnStatement[78,101]
        argument: CallExpression[85,101]
          callee: MemberExpression[85,96]
            object: Identifier[85,91] name="events"
            property: Identifier[92,96] name="join"
          arguments: Literal[97,100] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
function run() {
  var events = [];
  do {
    events.push("continue");
    continue;
  } while (false);
  return events.join("|");
}
```

## prints {"mode":"minify"}: code

```
function run(){var events=[];do{events.push("continue");continue}while(false);return events.join("|")}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
function run(){var events=[];return events.push(`continue`),events.join(`|`)}
```

## prints {"mode":"copy"}: code

```
function run(){var events=[];do{events.push("continue");continue}while(false);return events.join("|")}

```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false}: code

```
function run(){var events=[];return events.push(`continue`),events.join(`|`)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"map":true}: code

```
function run(){var events=[];return events.push(`continue`),events.join(`|`)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 run(){ <- 1:9 run
1:15 var  <- 1:15
1:19 events= <- 1:19 events
1:26 []; <- 1:26
1:29 return  <- 1:78
1:36 events.push( <- 1:32 events
1:48 `continue`), <- 1:44
1:60 events.join( <- 1:85 events
1:72 `|`)} <- 1:97
```
