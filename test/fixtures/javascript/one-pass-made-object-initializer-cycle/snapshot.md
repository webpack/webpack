## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[14,15] try[15,18] {[18,19] const[19,24] name[25,30] =[30,31] ([31,32] num[32,33] ,[33,34] name[34,39] )[39,40] ;[40,41] function[41,49] name[50,54] ([54,55] )[55,56] {[56,57] return[57,63] name[64,69] }[69,70] return[70,76] name[77,81] ([81,82] )[82,83] ==/!=/===/!==[83,86] name[86,90] ([90,91] )[91,92] }[92,93] catch[93,98] ([98,99] name[99,100] )[100,101] {[101,102] return[102,108] name[109,110] .[110,111] name[111,115] }[115,116] }[116,117] name[118,125] .[125,126] name[126,129] ([129,130] name[130,133] ([133,134] )[134,135] )[135,136] ;[136,137] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body[0]: FunctionDeclaration[0,117]
    id: Identifier[9,12] name="run"
    body: BlockStatement[14,117]
      body: TryStatement[15,116]
        block: BlockStatement[18,93]
          body[0]: VariableDeclaration[19,41] kind="const"
            declarations: VariableDeclarator[25,40]
              id: Identifier[25,30] name="value"
              init: SequenceExpression[32,39]
                expressions[0]: Literal[32,33] value=0 raw="0"
                expressions[1]: Identifier[34,39] name="value"
          body[1]: FunctionDeclaration[41,70]
            id: Identifier[50,54] name="read"
            body: BlockStatement[56,70]
              body: ReturnStatement[57,69]
                argument: Identifier[64,69] name="value"
          body[2]: ReturnStatement[70,92]
            argument: BinaryExpression[77,92] operator="==="
              left: CallExpression[77,83]
                callee: Identifier[77,81] name="read"
              right: CallExpression[86,92]
                callee: Identifier[86,90] name="read"
        handler: CatchClause[93,116]
          param: Identifier[99,100] name="e"
          body: BlockStatement[101,116]
            body: ReturnStatement[102,115]
              argument: MemberExpression[109,115]
                object: Identifier[109,110] name="e"
                property: Identifier[111,115] name="name"
  body[1]: ExpressionStatement[118,137]
    expression: CallExpression[118,136]
      callee: MemberExpression[118,129]
        object: Identifier[118,125] name="console"
        property: Identifier[126,129] name="log"
      arguments: CallExpression[130,135]
        callee: Identifier[130,133] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  try {
    const value = (0, value);
    function read() {
      return value;
    }
    return read() === read();
  } catch (e) {
    return e.name;
  }
}
console.log(run());
```

## prints {"mode":"minify"}: code

```
function run(){try{const value=(0,value);function read(){return value}return read()===read()}catch(e){return e.name}}console.log(run());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(function(){try{let value=value;function read(){return value}return read()===read()}catch(e){return e.name}}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(){try{let value=value;function read(){return value}return read()===read()}catch(e){return e.name}}console.log(run());
```

## prints {"mode":"copy"}: code

```
function run(){try{const value=(0,value);function read(){return value}return read()===read()}catch(e){return e.name}}
console.log(run());

```
