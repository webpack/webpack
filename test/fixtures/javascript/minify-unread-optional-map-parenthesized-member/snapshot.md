## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] name[22,25] name[26,35] ;[35,36] return[39,45] ([46,47] ([47,48] name[48,57] =[58,59] name[60,69] ([69,70] )[70,71] )[71,72] ==/!=/===/!==[73,76] null[77,81] ||[82,84] name[85,94] ==/!=/===/!==[95,98] void[99,103] num[104,105] ?[110,111] void[112,116] num[117,118] :[123,124] name[125,134] .[134,135] name[135,139] )[139,140] ==/!=/===/!==[141,144] string[145,155|146,154]="EXPLICIT" ;[155,156] }[157,158] name[159,165] ([165,166] )[166,167] ;[167,168] end=169
```

## parses: tree

```
Program[0,169] sourceType="module"
  body[0]: FunctionDeclaration[0,158]
    id: Identifier[9,15] name="reader"
    body: BlockStatement[18,158]
      body[0]: VariableDeclaration[22,36] kind="let"
        declarations: VariableDeclarator[26,35]
          id: Identifier[26,35] name="temporary"
      body[1]: ReturnStatement[39,156]
        argument: BinaryExpression[46,155] operator="==="
          left: ConditionalExpression[47,139]
            test: LogicalExpression[47,105] operator="||"
              left: BinaryExpression[47,81] operator="==="
                left: AssignmentExpression[48,71] operator="="
                  left: Identifier[48,57] name="temporary"
                  right: CallExpression[60,71]
                    callee: Identifier[60,69] name="component"
                right: Literal[77,81] raw="null"
              right: BinaryExpression[85,105] operator="==="
                left: Identifier[85,94] name="temporary"
                right: UnaryExpression[99,105] prefix operator="void"
                  argument: Literal[104,105] value=0 raw="0"
            consequent: UnaryExpression[112,118] prefix operator="void"
              argument: Literal[117,118] value=0 raw="0"
            alternate: MemberExpression[125,139]
              object: Identifier[125,134] name="temporary"
              property: Identifier[135,139] name="mode"
          right: Literal[145,155] value="EXPLICIT" raw="\"EXPLICIT\""
  body[1]: ExpressionStatement[159,168]
    expression: CallExpression[159,167]
      callee: Identifier[159,165] name="reader"
```

## prints {"mode":"beautify"}: code

```
function reader() {
  let temporary;
  return (
      (temporary = component()) === null ||
        temporary === void 0 ? void 0 : temporary.mode
    ) ===
    "EXPLICIT";
}
reader();
```

## prints {"mode":"minify"}: code

```
function reader(){let temporary;return((temporary=component())===null||temporary===void 0?void 0:temporary.mode)==="EXPLICIT"}reader();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function reader(){return(component()?.mode)===`EXPLICIT`}reader();
```

## prints {"mode":"copy"}: code

```
function reader() {
  let temporary;
  return ((temporary = component()) === null || temporary === void 0
    ? void 0
    : temporary.mode) === "EXPLICIT";
}
reader();

```

## prints {"mode":"minify","ecma":2020,"module":false,"compress":{},"mangle":false,"map":true}: code

```
function reader(){return(component()?.mode)===`EXPLICIT`}reader();
```

## prints {"mode":"minify","ecma":2020,"module":false,"compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 reader(){ <- 1:9 reader
1:18 return <- 3:2
1:24 ( <- 3:10
1:25 component()?. <- 3:23 component
1:38 mode)=== <- 5:6
1:46 `EXPLICIT`} <- 5:26
1:57 reader(); <- 7:0 reader
```
