## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] do[13,15] {[15,16] if[16,18] ([18,19] true[19,23] )[23,24] {[24,25] string[25,37|26,36]="use strict" ;[37,38] name[38,42] ([42,43] string[43,53|44,52]="continue" )[53,54] }[54,55] ;[55,56] continue[56,64] }[64,65] while[65,70] ([70,71] false[71,76] )[76,77] ;[77,78] return[78,84] this[85,89] ==/!=/===/!==[89,92] name[92,101] }[101,102] function[102,110] name[111,115] ([115,116] name[116,121] )[121,122] {[122,123] name[123,130] .[130,131] name[131,134] ([134,135] name[135,140] )[140,141] }[141,142] name[142,149] .[149,150] name[150,153] ([153,154] name[154,155] ([155,156] )[156,157] )[157,158] ;[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body[0]: FunctionDeclaration[0,102]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,102]
      body[0]: DoWhileStatement[13,78]
        body: BlockStatement[15,65]
          body[0]: IfStatement[16,55]
            test: Literal[19,23] value=true raw="true"
            consequent: BlockStatement[24,55]
              body[0]: ExpressionStatement[25,38]
                expression: Literal[25,37] value="use strict" raw="\"use strict\""
              body[1]: ExpressionStatement[38,54]
                expression: CallExpression[38,54]
                  callee: Identifier[38,42] name="mark"
                  arguments: Literal[43,53] value="continue" raw="\"continue\""
          body[1]: EmptyStatement[55,56]
          body[2]: ContinueStatement[56,64]
        test: Literal[71,76] value=false raw="false"
      body[1]: ReturnStatement[78,101]
        argument: BinaryExpression[85,101] operator="==="
          left: ThisExpression[85,89]
          right: Identifier[92,101] name="undefined"
  body[1]: FunctionDeclaration[102,142]
    id: Identifier[111,115] name="mark"
    params: Identifier[116,121] name="value"
    body: BlockStatement[122,142]
      body: ExpressionStatement[123,141]
        expression: CallExpression[123,141]
          callee: MemberExpression[123,134]
            object: Identifier[123,130] name="console"
            property: Identifier[131,134] name="log"
          arguments: Identifier[135,140] name="value"
  body[2]: ExpressionStatement[142,159]
    expression: CallExpression[142,158]
      callee: MemberExpression[142,153]
        object: Identifier[142,149] name="console"
        property: Identifier[150,153] name="log"
      arguments: CallExpression[154,157]
        callee: Identifier[154,155] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  do {
    if (true) {
      "use strict";
      mark("continue");
    }
    continue;
  } while (false);
  return this === undefined;
}
function mark(value) {
  console.log(value);
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){do{if(true){"use strict";mark("continue")}continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"minify","ecma":5,"compress":{"side_effects":false,"ecma":5},"mangle":false,"module":false,"sourceType":"script"}: code

```
function f(){do{"use strict";mark("continue")}while(0);return this===void 0}function mark(value){console.log(value)}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){do{if(true){"use strict";mark("continue")};continue}while(false);return this===undefined}function mark(value){console.log(value)}console.log(f());

```
