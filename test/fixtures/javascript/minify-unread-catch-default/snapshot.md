## tokenizes: tokens

```
try[0,3] {[4,5] throw[7,12] {[13,14] name[15,18] name[19,20] ([20,21] )[21,22] {[23,24] name[25,32] .[32,33] name[33,36] ([36,37] string[37,43|38,42]="read" )[43,44] ;[44,45] }[46,47] }[48,49] ;[49,50] }[51,52] catch[53,58] ([59,60] {[60,61] name[62,63] =[64,65] ([66,67] num[67,68] ,[68,69] function[70,78] ([78,79] )[79,80] {[81,82] }[82,83] )[83,84] ,[84,85] name[86,87] =[88,89] name[90,97] .[97,98] name[98,101] ([101,102] string[102,111|103,110]="default" )[111,112] ,[112,113] name[114,115] =[116,117] num[118,119] }[120,121] )[121,122] {[123,124] name[126,133] .[133,134] name[134,137] ([137,138] name[138,139] )[139,140] ;[140,141] }[142,143] try[144,147] {[148,149] throw[151,156] {[157,158] }[158,159] ;[159,160] }[161,162] catch[163,168] ([169,170] {[170,171] name[172,173] =[174,175] num[176,177] ,[177,178] name[179,180] =[181,182] name[183,184] }[185,186] )[186,187] {[188,189] name[191,198] .[198,199] name[199,202] ([202,203] name[203,204] )[204,205] ;[205,206] }[207,208] end=209
```

## parses: tree

```
Program[0,209] sourceType="module"
  body[0]: TryStatement[0,143]
    block: BlockStatement[4,52]
      body: ThrowStatement[7,50]
        argument: ObjectExpression[13,49]
          properties: Property[15,47] kind="get"
            key: Identifier[19,20] name="x"
            value: FunctionExpression[20,47]
              body: BlockStatement[23,47]
                body: ExpressionStatement[25,45]
                  expression: CallExpression[25,44]
                    callee: MemberExpression[25,36]
                      object: Identifier[25,32] name="console"
                      property: Identifier[33,36] name="log"
                    arguments: Literal[37,43] value="read" raw="\"read\""
    handler: CatchClause[53,143]
      param: ObjectPattern[60,121]
        properties[0]: Property[62,84] shorthand kind="init"
          key: Identifier[62,63] name="x"
          value: AssignmentPattern[62,84]
            left: Identifier[62,63] name="x"
            right: SequenceExpression[67,83]
              expressions[0]: Literal[67,68] value=0 raw="0"
              expressions[1]: FunctionExpression[70,83]
                body: BlockStatement[81,83]
        properties[1]: Property[86,112] shorthand kind="init"
          key: Identifier[86,87] name="y"
          value: AssignmentPattern[86,112]
            left: Identifier[86,87] name="y"
            right: CallExpression[90,112]
              callee: MemberExpression[90,101]
                object: Identifier[90,97] name="console"
                property: Identifier[98,101] name="log"
              arguments: Literal[102,111] value="default" raw="\"default\""
        properties[2]: Property[114,119] shorthand kind="init"
          key: Identifier[114,115] name="z"
          value: AssignmentPattern[114,119]
            left: Identifier[114,115] name="z"
            right: Literal[118,119] value=3 raw="3"
      body: BlockStatement[123,143]
        body: ExpressionStatement[126,141]
          expression: CallExpression[126,140]
            callee: MemberExpression[126,137]
              object: Identifier[126,133] name="console"
              property: Identifier[134,137] name="log"
            arguments: Identifier[138,139] name="z"
  body[1]: TryStatement[144,208]
    block: BlockStatement[148,162]
      body: ThrowStatement[151,160]
        argument: ObjectExpression[157,159]
    handler: CatchClause[163,208]
      param: ObjectPattern[170,186]
        properties[0]: Property[172,177] shorthand kind="init"
          key: Identifier[172,173] name="x"
          value: AssignmentPattern[172,177]
            left: Identifier[172,173] name="x"
            right: Literal[176,177] value=4 raw="4"
        properties[1]: Property[179,184] shorthand kind="init"
          key: Identifier[179,180] name="y"
          value: AssignmentPattern[179,184]
            left: Identifier[179,180] name="y"
            right: Identifier[183,184] name="x"
      body: BlockStatement[188,208]
        body: ExpressionStatement[191,206]
          expression: CallExpression[191,205]
            callee: MemberExpression[191,202]
              object: Identifier[191,198] name="console"
              property: Identifier[199,202] name="log"
            arguments: Identifier[203,204] name="y"
```

## prints {"mode":"beautify"}: code

```
try {
  throw {
    get x() {
      console.log("read");
    },
  };
} catch ({ x = (0, function () {}), y = console.log("default"), z = 3 }) {
  console.log(z);
}
try {
  throw {};
} catch ({ x = 4, y = x }) {
  console.log(y);
}
```

## prints {"mode":"minify"}: code

```
try{throw{get x(){console.log("read")}}}catch({x=(0,function(){}),y=console.log("default"),z=3}){console.log(z)}try{throw{}}catch({x=4,y=x}){console.log(y)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
try{throw{get x(){console.log("read")}}}catch({x,y=console.log("default"),z=3}){console.log(z)}try{throw{}}catch({x=4,y=x}){console.log(y)}
```

## prints {"mode":"copy"}: code

```
try {
	throw { get x() { console.log("read"); } };
} catch ({ x = (0, function() {}), y = console.log("default"), z = 3 }) {
	console.log(z);
}
try {
	throw {};
} catch ({ x = 4, y = x }) {
	console.log(y);
}

```
