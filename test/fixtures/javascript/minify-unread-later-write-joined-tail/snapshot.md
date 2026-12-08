## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] }[13,14] ;[14,15] function[16,24] name[25,30] ([30,31] name[31,32] ,[32,33] name[34,35] )[35,36] {[37,38] var[40,43] name[44,50] ;[50,51] if[53,55] ([56,57] name[57,58] )[58,59] {[60,61] name[64,70] =[71,72] name[73,77] ([77,78] name[78,79] )[79,80] ;[80,81] if[84,86] ([87,88] !/~[88,89] name[89,95] )[95,96] return[97,103] num[104,105] ;[105,106] name[109,110] .[110,111] name[111,115] =[116,117] name[118,124] ;[124,125] }[127,128] else[129,133] {[134,135] name[138,144] =[145,146] name[147,151] ([151,152] name[152,153] )[153,154] ;[154,155] name[158,159] .[159,160] name[160,164] =[165,166] name[167,173] ;[173,174] }[176,177] }[178,179] function[180,188] name[189,193] ([193,194] name[194,199] )[199,200] {[201,202] return[204,210] name[211,216] ;[216,217] }[218,219] name[220,225] ([225,226] num[226,227] ,[227,228] name[229,234] )[234,235] ;[235,236] name[237,244] .[244,245] name[245,248] ([248,249] name[249,254] .[254,255] name[255,259] ==/!=/===/!==[260,263] name[264,269] )[269,270] ;[270,271] end=272
```

## parses: tree

```
Program[0,272] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="hosts"
      init: ObjectExpression[12,14]
  body[1]: FunctionDeclaration[16,179]
    id: Identifier[25,30] name="parse"
    params[0]: Identifier[31,32] name="a"
    params[1]: Identifier[34,35] name="b"
    body: BlockStatement[37,179]
      body[0]: VariableDeclaration[40,51] kind="var"
        declarations: VariableDeclarator[44,50]
          id: Identifier[44,50] name="result"
      body[1]: IfStatement[53,177]
        test: Identifier[57,58] name="a"
        consequent: BlockStatement[60,128]
          body[0]: ExpressionStatement[64,81]
            expression: AssignmentExpression[64,80] operator="="
              left: Identifier[64,70] name="result"
              right: CallExpression[73,80]
                callee: Identifier[73,77] name="read"
                arguments: Identifier[78,79] name="a"
          body[1]: IfStatement[84,106]
            test: UnaryExpression[88,95] prefix operator="!"
              argument: Identifier[89,95] name="result"
            consequent: ReturnStatement[97,106]
              argument: Literal[104,105] value=1 raw="1"
          body[2]: ExpressionStatement[109,125]
            expression: AssignmentExpression[109,124] operator="="
              left: MemberExpression[109,115]
                object: Identifier[109,110] name="b"
                property: Identifier[111,115] name="host"
              right: Identifier[118,124] name="result"
        alternate: BlockStatement[134,177]
          body[0]: ExpressionStatement[138,155]
            expression: AssignmentExpression[138,154] operator="="
              left: Identifier[138,144] name="result"
              right: CallExpression[147,154]
                callee: Identifier[147,151] name="read"
                arguments: Identifier[152,153] name="b"
          body[1]: ExpressionStatement[158,174]
            expression: AssignmentExpression[158,173] operator="="
              left: MemberExpression[158,164]
                object: Identifier[158,159] name="b"
                property: Identifier[160,164] name="host"
              right: Identifier[167,173] name="result"
  body[2]: FunctionDeclaration[180,219]
    id: Identifier[189,193] name="read"
    params: Identifier[194,199] name="value"
    body: BlockStatement[201,219]
      body: ReturnStatement[204,217]
        argument: Identifier[211,216] name="value"
  body[3]: ExpressionStatement[220,236]
    expression: CallExpression[220,235]
      callee: Identifier[220,225] name="parse"
      arguments[0]: Literal[226,227] value=0 raw="0"
      arguments[1]: Identifier[229,234] name="hosts"
  body[4]: ExpressionStatement[237,271]
    expression: CallExpression[237,270]
      callee: MemberExpression[237,248]
        object: Identifier[237,244] name="console"
        property: Identifier[245,248] name="log"
      arguments: BinaryExpression[249,269] operator="==="
        left: MemberExpression[249,259]
          object: Identifier[249,254] name="hosts"
          property: Identifier[255,259] name="host"
        right: Identifier[264,269] name="hosts"
```

## prints {"mode":"minify"}: code

```
var hosts={};function parse(a,b){var result;if(a){result=read(a);if(!result)return 1;b.host=result}else{result=read(b);b.host=result}}function read(value){return value}parse(0,hosts);console.log(hosts.host===hosts);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var hosts={};function parse(a,b){var result;if(a){if(!(result=read(a)))return 1}else result=read(b);b.host=result}function read(value){return value}parse(0,hosts),console.log(hosts.host===hosts);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var hosts={};function parse(a,b){var result;if(a){if(!(result=read(a)))return 1}else result=read(b);b.host=result}function read(value){return value}parse(0,hosts),console.log(hosts.host===hosts);
```
