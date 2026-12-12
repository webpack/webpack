## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] return[20,26] string[27,29|28,28]="" ;[29,30] }[31,32] name[33,40] .[40,41] name[41,44] ([44,45] ([45,46] num[46,47] ?[48,49] string[50,55|51,54]="abc" :[56,57] num[58,59] )[59,60] .[60,61] name[61,67] ,[67,68] ([69,70] num[70,71] ||[72,74] string[75,79|76,78]="de" )[79,80] .[80,81] name[81,87] ,[87,88] ([89,90] name[90,95] ([95,96] )[96,97] ||[98,100] string[101,104|102,103]="x" )[104,105] .[105,106] name[106,112] )[112,113] ;[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: FunctionDeclaration[0,32]
    id: Identifier[9,14] name="empty"
    body: BlockStatement[17,32]
      body: ReturnStatement[20,30]
        argument: Literal[27,29] raw="\"\""
  body[1]: ExpressionStatement[33,114]
    expression: CallExpression[33,113]
      callee: MemberExpression[33,44]
        object: Identifier[33,40] name="console"
        property: Identifier[41,44] name="log"
      arguments[0]: MemberExpression[45,67]
        object: ConditionalExpression[46,59]
          test: Literal[46,47] value=1 raw="1"
          consequent: Literal[50,55] value="abc" raw="\"abc\""
          alternate: Literal[58,59] value=0 raw="0"
        property: Identifier[61,67] name="length"
      arguments[1]: MemberExpression[69,87]
        object: LogicalExpression[70,79] operator="||"
          left: Literal[70,71] value=0 raw="0"
          right: Literal[75,79] value="de" raw="\"de\""
        property: Identifier[81,87] name="length"
      arguments[2]: MemberExpression[89,112]
        object: LogicalExpression[90,104] operator="||"
          left: CallExpression[90,97]
            callee: Identifier[90,95] name="empty"
          right: Literal[101,104] value="x" raw="\"x\""
        property: Identifier[106,112] name="length"
```

## prints {"mode":"beautify"}: code

```
function empty() {
  return "";
}
console.log(
  (1 ? "abc" : 0).length,
  (0 || "de").length,
  (empty() || "x").length
);
```

## prints {"mode":"minify"}: code

```
function empty(){return""}console.log((1?"abc":0).length,(0||"de").length,(empty()||"x").length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function empty(){return""}console.log(3,2,(empty()||"x").length);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function empty(){return""}console.log(3,2,(empty()||"x").length);
```

## prints {"mode":"copy"}: code

```
function empty() {
	return "";
}
console.log((1 ? "abc" : 0).length, (0 || "de").length, (empty() || "x").length);

```
