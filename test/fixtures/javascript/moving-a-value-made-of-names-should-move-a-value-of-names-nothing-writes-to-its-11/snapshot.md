## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,23] ([23,24] )[24,25] ;[25,26] var[26,29] name[30,31] =[31,32] !/~[32,33] name[33,34] ;[34,35] name[35,41] ([41,42] )[42,43] ;[43,44] return[44,50] name[51,52] }[52,53] function[53,61] name[62,66] ([66,67] )[67,68] {[68,69] name[69,76] .[76,77] name[77,80] ([80,81] string[81,87|82,86]="read" )[87,88] ;[88,89] return[89,95] num[96,97] }[97,98] function[98,106] name[107,113] ([113,114] )[114,115] {[115,116] name[116,123] .[123,124] name[124,127] ([127,128] string[128,136|129,135]="middle" )[136,137] }[137,138] name[138,145] .[145,146] name[146,149] ([149,150] name[150,151] ([151,152] )[152,153] )[153,154] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,53]
      body[0]: VariableDeclaration[13,26] kind="var"
        declarations: VariableDeclarator[17,25]
          id: Identifier[17,18] name="a"
          init: CallExpression[19,25]
            callee: Identifier[19,23] name="read"
      body[1]: VariableDeclaration[26,35] kind="var"
        declarations: VariableDeclarator[30,34]
          id: Identifier[30,31] name="b"
          init: UnaryExpression[32,34] prefix operator="!"
            argument: Identifier[33,34] name="a"
      body[2]: ExpressionStatement[35,44]
        expression: CallExpression[35,43]
          callee: Identifier[35,41] name="middle"
      body[3]: ReturnStatement[44,52]
        argument: Identifier[51,52] name="b"
  body[1]: FunctionDeclaration[53,98]
    id: Identifier[62,66] name="read"
    body: BlockStatement[68,98]
      body[0]: ExpressionStatement[69,89]
        expression: CallExpression[69,88]
          callee: MemberExpression[69,80]
            object: Identifier[69,76] name="console"
            property: Identifier[77,80] name="log"
          arguments: Literal[81,87] value="read" raw="\"read\""
      body[1]: ReturnStatement[89,97]
        argument: Literal[96,97] value=1 raw="1"
  body[2]: FunctionDeclaration[98,138]
    id: Identifier[107,113] name="middle"
    body: BlockStatement[115,138]
      body: ExpressionStatement[116,137]
        expression: CallExpression[116,137]
          callee: MemberExpression[116,127]
            object: Identifier[116,123] name="console"
            property: Identifier[124,127] name="log"
          arguments: Literal[128,136] value="middle" raw="\"middle\""
  body[3]: ExpressionStatement[138,154]
    expression: CallExpression[138,154]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments: CallExpression[150,153]
        callee: Identifier[150,151] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = read();
  var b = !a;
  middle();
  return b;
}
function read() {
  console.log("read");
  return 1;
}
function middle() {
  console.log("middle");
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){var a=read();var b=!a;middle();return b}function read(){console.log("read");return 1}function middle(){console.log("middle")}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){var a=read();var b=!a;middle();return b}function read(){console.log("read");return 1}function middle(){console.log("middle")}console.log(f())
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){var b=!read();return middle(),b}function read(){return console.log("read"),1}function middle(){console.log("middle")}console.log(f());
```
