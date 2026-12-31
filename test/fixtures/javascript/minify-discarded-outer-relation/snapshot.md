## tokenizes: tokens

```
([0,1] {[1,2] name[3,10] ([10,11] )[11,12] {[13,14] name[15,22] .[22,23] name[23,26] ([26,27] string[27,44|28,43]="left conversion" )[44,45] ;[45,46] return[47,53] num[54,55] ;[55,56] }[57,58] }[59,60] )[60,61] </>/<=/>=[62,63] ([65,66] {[66,67] name[68,75] ([75,76] )[76,77] {[78,79] name[80,87] .[87,88] name[88,91] ([91,92] string[92,110|93,109]="right conversion" )[110,111] ;[111,112] return[113,119] num[120,121] ;[121,122] }[123,124] }[125,126] )[126,127] </>/<=/>=[128,129] ([131,132] name[132,139] .[139,140] name[140,143] ([143,144] string[144,159|145,158]="right operand" )[159,160] ,[160,161] num[162,163] )[163,164] ;[164,165] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body: ExpressionStatement[0,165]
    expression: BinaryExpression[0,164] operator=">"
      left: BinaryExpression[0,127] operator="<"
        left: ObjectExpression[1,60]
          properties: Property[3,58] method kind="init"
            key: Identifier[3,10] name="valueOf"
            value: FunctionExpression[10,58]
              body: BlockStatement[13,58]
                body[0]: ExpressionStatement[15,46]
                  expression: CallExpression[15,45]
                    callee: MemberExpression[15,26]
                      object: Identifier[15,22] name="console"
                      property: Identifier[23,26] name="log"
                    arguments: Literal[27,44] value="left conversion" raw="\"left conversion\""
                body[1]: ReturnStatement[47,56]
                  argument: Literal[54,55] value=1 raw="1"
        right: ObjectExpression[66,126]
          properties: Property[68,124] method kind="init"
            key: Identifier[68,75] name="valueOf"
            value: FunctionExpression[75,124]
              body: BlockStatement[78,124]
                body[0]: ExpressionStatement[80,112]
                  expression: CallExpression[80,111]
                    callee: MemberExpression[80,91]
                      object: Identifier[80,87] name="console"
                      property: Identifier[88,91] name="log"
                    arguments: Literal[92,110] value="right conversion" raw="\"right conversion\""
                body[1]: ReturnStatement[113,122]
                  argument: Literal[120,121] value=3 raw="3"
      right: SequenceExpression[132,163]
        expressions[0]: CallExpression[132,160]
          callee: MemberExpression[132,143]
            object: Identifier[132,139] name="console"
            property: Identifier[140,143] name="log"
          arguments: Literal[144,159] value="right operand" raw="\"right operand\""
        expressions[1]: Literal[162,163] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
      {
        valueOf() {
          console.log("left conversion");
          return 1;
        }
      }
    ) <
    {
      valueOf() {
        console.log("right conversion");
        return 3;
      },
    } >
  (console.log("right operand"), 2);
```

## prints {"mode":"minify"}: code

```
({valueOf(){console.log("left conversion");return 1}})<{valueOf(){console.log("right conversion");return 3}}>(console.log("right operand"),2);
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
({valueOf:()=>(console.log("left conversion"),1)})<{valueOf:()=>(console.log("right conversion"),3)},console.log("right operand");
```

## prints {"mode":"copy"}: code

```
({ valueOf() { console.log("left conversion"); return 1; } }) <
	({ valueOf() { console.log("right conversion"); return 3; } }) >
	(console.log("right operand"), 2);

```
