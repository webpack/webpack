## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] typeof[12,18] void[19,23] num[24,25] ,[25,26] typeof[26,32] name[33,42] ,[42,43] typeof[43,49] void[50,54] num[55,56] </>/<=/>=[56,57] string[57,60|58,59]="u" ,[60,61] typeof[61,67] name[68,77] ==/!=/===/!==[77,79] string[79,90|80,89]="undefined" )[90,91] ;[91,92] function[92,100] name[101,102] ([102,103] name[103,112] )[112,113] {[113,114] return[114,120] typeof[121,127] name[128,137] }[137,138] name[138,145] .[145,146] name[146,149] ([149,150] name[150,151] ([151,152] num[152,153] )[153,154] ,[154,155] typeof[155,161] void[162,166] name[167,174] .[174,175] name[175,178] ([178,179] num[179,180] )[180,181] ,[181,182] !/~[182,183] void[183,187] num[188,189] ,[189,190] +/-[190,191] name[191,200] ?[200,201] num[201,202] :[202,203] num[203,204] )[204,205] end=205
```

## parses: tree

```
Program[0,205] sourceType="module"
  body[0]: ExpressionStatement[0,92]
    expression: CallExpression[0,91]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,25] prefix operator="typeof"
        argument: UnaryExpression[19,25] prefix operator="void"
          argument: Literal[24,25] value=0 raw="0"
      arguments[1]: UnaryExpression[26,42] prefix operator="typeof"
        argument: Identifier[33,42] name="undefined"
      arguments[2]: BinaryExpression[43,60] operator="<"
        left: UnaryExpression[43,56] prefix operator="typeof"
          argument: UnaryExpression[50,56] prefix operator="void"
            argument: Literal[55,56] value=0 raw="0"
        right: Literal[57,60] value="u" raw="\"u\""
      arguments[3]: BinaryExpression[61,90] operator="=="
        left: UnaryExpression[61,77] prefix operator="typeof"
          argument: Identifier[68,77] name="undefined"
        right: Literal[79,90] value="undefined" raw="\"undefined\""
  body[1]: FunctionDeclaration[92,138]
    id: Identifier[101,102] name="f"
    params: Identifier[103,112] name="undefined"
    body: BlockStatement[113,138]
      body: ReturnStatement[114,137]
        argument: UnaryExpression[121,137] prefix operator="typeof"
          argument: Identifier[128,137] name="undefined"
  body[2]: ExpressionStatement[138,205]
    expression: CallExpression[138,205]
      callee: MemberExpression[138,149]
        object: Identifier[138,145] name="console"
        property: Identifier[146,149] name="log"
      arguments[0]: CallExpression[150,154]
        callee: Identifier[150,151] name="f"
        arguments: Literal[152,153] value=1 raw="1"
      arguments[1]: UnaryExpression[155,181] prefix operator="typeof"
        argument: UnaryExpression[162,181] prefix operator="void"
          argument: CallExpression[167,181]
            callee: MemberExpression[167,178]
              object: Identifier[167,174] name="console"
              property: Identifier[175,178] name="log"
            arguments: Literal[179,180] value=2 raw="2"
      arguments[2]: UnaryExpression[182,189] prefix operator="!"
        argument: UnaryExpression[183,189] prefix operator="void"
          argument: Literal[188,189] value=0 raw="0"
      arguments[3]: ConditionalExpression[190,204]
        test: UnaryExpression[190,200] prefix operator="-"
          argument: Identifier[191,200] name="undefined"
        consequent: Literal[201,202] value=3 raw="3"
        alternate: Literal[203,204] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
console.log(
  typeof void 0,
  typeof undefined,
  typeof void 0 < "u",
  typeof undefined == "undefined"
);
function f(undefined) {
  return typeof undefined;
}
console.log(f(1), typeof void console.log(2), !void 0, -undefined ? 3 : 4);
```

## prints {"mode":"minify"}: code

```
console.log(typeof void 0,typeof undefined,typeof void 0<"u",typeof undefined=="undefined");function f(undefined){return typeof undefined}console.log(f(1),typeof void console.log(2),!void 0,-undefined?3:4);
```

## prints {"mode":"minify","compress":{}}: code

```
console.log("undefined","undefined",!1,!0);function f(e){return typeof e}console.log(f(1),typeof void console.log(2),!void 0,4);
```

## prints {"mode":"copy"}: code

```
console.log(typeof void 0,typeof undefined,typeof void 0<"u",typeof undefined=="undefined");function f(undefined){return typeof undefined}console.log(f(1),typeof void console.log(2),!void 0,-undefined?3:4)
```
