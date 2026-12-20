## tokenizes: tokens

```
function[0,8] name[9,20] ([20,21] )[21,22] {[22,23] return[23,29] name[30,41] .[41,42] name[42,48] ==/!=/===/!==[48,51] name[51,54] }[54,55] function[55,63] name[64,67] ([67,68] )[68,69] {[69,70] var[70,73] name[74,80] =[80,81] [[81,82] ][82,83] ;[83,84] do[84,86] {[86,87] name[87,93] .[93,94] name[94,98] ([98,99] string[99,109|100,108]="continue" ,[109,110] name[110,121] ([121,122] )[122,123] )[123,124] ;[124,125] continue[125,133] }[133,134] while[134,139] ([139,140] false[140,145] )[145,146] ;[146,147] return[147,153] name[154,160] .[160,161] name[161,165] ([165,166] string[166,169|167,168]="|" )[169,170] }[170,171] name[171,178] .[178,179] name[179,182] ([182,183] name[183,186] ([186,187] )[187,188] )[188,189] ;[189,190] end=191
```

## parses: tree

```
Program[0,191] sourceType="module"
  body[0]: FunctionDeclaration[0,55]
    id: Identifier[9,20] name="callerCheck"
    body: BlockStatement[22,55]
      body: ReturnStatement[23,54]
        argument: BinaryExpression[30,54] operator="==="
          left: MemberExpression[30,48]
            object: Identifier[30,41] name="callerCheck"
            property: Identifier[42,48] name="caller"
          right: Identifier[51,54] name="run"
  body[1]: FunctionDeclaration[55,171]
    id: Identifier[64,67] name="run"
    body: BlockStatement[69,171]
      body[0]: VariableDeclaration[70,84] kind="var"
        declarations: VariableDeclarator[74,83]
          id: Identifier[74,80] name="events"
          init: ArrayExpression[81,83]
      body[1]: DoWhileStatement[84,147]
        body: BlockStatement[86,134]
          body[0]: ExpressionStatement[87,125]
            expression: CallExpression[87,124]
              callee: MemberExpression[87,98]
                object: Identifier[87,93] name="events"
                property: Identifier[94,98] name="push"
              arguments[0]: Literal[99,109] value="continue" raw="\"continue\""
              arguments[1]: CallExpression[110,123]
                callee: Identifier[110,121] name="callerCheck"
          body[1]: ContinueStatement[125,133]
        test: Literal[140,145] value=false raw="false"
      body[2]: ReturnStatement[147,170]
        argument: CallExpression[154,170]
          callee: MemberExpression[154,165]
            object: Identifier[154,160] name="events"
            property: Identifier[161,165] name="join"
          arguments: Literal[166,169] value="|" raw="\"|\""
  body[2]: ExpressionStatement[171,190]
    expression: CallExpression[171,189]
      callee: MemberExpression[171,182]
        object: Identifier[171,178] name="console"
        property: Identifier[179,182] name="log"
      arguments: CallExpression[183,188]
        callee: Identifier[183,186] name="run"
```

## prints {"mode":"beautify"}: code

```
function callerCheck() {
  return callerCheck.caller === run;
}
function run() {
  var events = [];
  do {
    events.push("continue", callerCheck());
    continue;
  } while (false);
  return events.join("|");
}
console.log(run());
```

## prints {"mode":"minify"}: code

```
function callerCheck(){return callerCheck.caller===run}function run(){var events=[];do{events.push("continue",callerCheck());continue}while(false);return events.join("|")}console.log(run());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
function callerCheck(){return callerCheck.caller===run}function run(){var events=[];return events.push(`continue`,callerCheck()),events.join(`|`)}console.log(run());
```

## prints {"mode":"copy"}: code

```
function callerCheck(){return callerCheck.caller===run}function run(){var events=[];do{events.push("continue",callerCheck());continue}while(false);return events.join("|")}console.log(run());

```
