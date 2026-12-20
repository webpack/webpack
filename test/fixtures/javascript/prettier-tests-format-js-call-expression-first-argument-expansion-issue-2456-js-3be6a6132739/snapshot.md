## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] =>[4,6] {[7,8] name[9,10] }[11,12] ,[12,13] name[14,17] .[17,18] name[18,25] .[25,26] name[26,34] ([34,35] string[35,40|36,39]="asd" )[40,41] &&[42,44] name[45,48] .[48,49] name[49,56] .[56,57] name[57,65] ([65,66] string[66,70|67,69]="id" )[70,71] &&[72,74] name[77,80] .[80,81] name[81,88] .[88,89] name[89,97] ([97,98] string[98,103|99,102]="\"1\"" )[103,104] &&[105,107] name[108,111] .[111,112] name[112,119] .[119,120] name[120,128] ([128,129] string[129,136|130,135]="Model" )[136,137] &&[138,140] name[143,146] .[146,147] name[147,154] .[154,155] name[155,163] ([163,164] string[164,169|165,168]="/id" )[169,170] &&[171,173] name[174,177] .[177,178] name[178,185] .[185,186] name[186,194] ([194,195] string[195,215|196,214]="identifier(number)" )[215,216] )[217,218] end=219
```

## parses: tree

```
Program[0,219] sourceType="module"
  body: ExpressionStatement[0,218]
    expression: CallExpression[0,218]
      callee: Identifier[0,1] name="f"
      arguments[0]: ArrowFunctionExpression[2,12]
        params: Identifier[2,3] name="x"
        body: BlockStatement[7,12]
          body: ExpressionStatement[9,10]
            expression: Identifier[9,10] name="y"
      arguments[1]: LogicalExpression[14,216] operator="&&"
        left: LogicalExpression[14,170] operator="&&"
          left: LogicalExpression[14,137] operator="&&"
            left: LogicalExpression[14,104] operator="&&"
              left: LogicalExpression[14,71] operator="&&"
                left: CallExpression[14,41]
                  callee: MemberExpression[14,34]
                    object: MemberExpression[14,25]
                      object: Identifier[14,17] name="err"
                      property: Identifier[18,25] name="message"
                    property: Identifier[26,34] name="includes"
                  arguments: Literal[35,40] value="asd" raw="\"asd\""
                right: CallExpression[45,71]
                  callee: MemberExpression[45,65]
                    object: MemberExpression[45,56]
                      object: Identifier[45,48] name="err"
                      property: Identifier[49,56] name="message"
                    property: Identifier[57,65] name="includes"
                  arguments: Literal[66,70] value="id" raw="\"id\""
              right: CallExpression[77,104]
                callee: MemberExpression[77,97]
                  object: MemberExpression[77,88]
                    object: Identifier[77,80] name="err"
                    property: Identifier[81,88] name="message"
                  property: Identifier[89,97] name="includes"
                arguments: Literal[98,103] value="\"1\"" raw="'\"1\"'"
            right: CallExpression[108,137]
              callee: MemberExpression[108,128]
                object: MemberExpression[108,119]
                  object: Identifier[108,111] name="err"
                  property: Identifier[112,119] name="message"
                property: Identifier[120,128] name="includes"
              arguments: Literal[129,136] value="Model" raw="\"Model\""
          right: CallExpression[143,170]
            callee: MemberExpression[143,163]
              object: MemberExpression[143,154]
                object: Identifier[143,146] name="err"
                property: Identifier[147,154] name="message"
              property: Identifier[155,163] name="includes"
            arguments: Literal[164,169] value="/id" raw="\"/id\""
        right: CallExpression[174,216]
          callee: MemberExpression[174,194]
            object: MemberExpression[174,185]
              object: Identifier[174,177] name="err"
              property: Identifier[178,185] name="message"
            property: Identifier[186,194] name="includes"
          arguments: Literal[195,215] value="identifier(number)" raw="\"identifier(number)\""
```

## prints {"mode":"beautify"}: code

```
f(
  (x) => {
    y;
  },
  err.message.includes("asd") && err.message.includes("id") &&
    err.message.includes('"1"') &&
    err.message.includes("Model") &&
    err.message.includes("/id") &&
    err.message.includes("identifier(number)")
);
```

## prints {"mode":"minify"}: code

```
f(x=>{y},err.message.includes("asd")&&err.message.includes("id")&&err.message.includes('"1"')&&err.message.includes("Model")&&err.message.includes("/id")&&err.message.includes("identifier(number)"));
```

## prints {"mode":"copy"}: code

```
f(x => { y }, err.message.includes("asd") && err.message.includes("id") &&
  err.message.includes('"1"') && err.message.includes("Model") &&
  err.message.includes("/id") && err.message.includes("identifier(number)")
)

```
