## tokenizes: tokens

```
function[9,17] name[18,19] ([19,20] name[20,21] )[21,22] {[23,24] return[35,41] name[42,43] ?[44,45] true[46,50] :[51,52] void[53,57] num[58,59] ;[59,60] return[71,77] name[78,79] ;[79,80] }[89,90] name[92,99] .[99,100] name[100,103] ([103,104] [[104,105] name[105,114] ,[114,115] null[115,119] ,[119,120] num[120,121] ,[121,122] false[122,127] ,[127,128] string[128,130|129,129]="" ,[130,131] num[131,132] ,[132,133] {[133,134] }[134,135] ,[135,136] string[136,141|137,140]="yes" ][141,142] .[142,143] name[143,146] ([146,147] name[147,148] )[148,149] .[149,150] name[150,153] ([153,154] name[154,160] )[160,161] .[161,162] name[162,166] ([166,167] string[167,170|168,169]="|" )[170,171] )[171,172] ;[172,173] end=174
```

## parses: tree

```
Program[0,174] sourceType="module"
  body[0]: FunctionDeclaration[9,90]
    id: Identifier[18,19] name="f"
    params: Identifier[20,21] name="x"
    body: BlockStatement[23,90]
      body[0]: ReturnStatement[35,60]
        argument: ConditionalExpression[42,59]
          test: Identifier[42,43] name="x"
          consequent: Literal[46,50] value=true raw="true"
          alternate: UnaryExpression[53,59] prefix operator="void"
            argument: Literal[58,59] value=0 raw="0"
      body[1]: ReturnStatement[71,80]
        argument: Identifier[78,79] name="y"
  body[1]: ExpressionStatement[92,173]
    expression: CallExpression[92,172]
      callee: MemberExpression[92,103]
        object: Identifier[92,99] name="console"
        property: Identifier[100,103] name="log"
      arguments: CallExpression[104,171]
        callee: MemberExpression[104,166]
          object: CallExpression[104,161]
            callee: MemberExpression[104,153]
              object: CallExpression[104,149]
                callee: MemberExpression[104,146]
                  object: ArrayExpression[104,142]
                    elements[0]: Identifier[105,114] name="undefined"
                    elements[1]: Literal[115,119] raw="null"
                    elements[2]: Literal[120,121] value=0 raw="0"
                    elements[3]: Literal[122,127] value=false raw="false"
                    elements[4]: Literal[128,130] raw="\"\""
                    elements[5]: Literal[131,132] value=1 raw="1"
                    elements[6]: ObjectExpression[133,135]
                    elements[7]: Literal[136,141] value="yes" raw="\"yes\""
                  property: Identifier[143,146] name="map"
                arguments: Identifier[147,148] name="f"
              property: Identifier[150,153] name="map"
            arguments: Identifier[154,160] name="String"
          property: Identifier[162,166] name="join"
        arguments: Literal[167,170] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return x ? true : void 0;
  return y;
}

console.log(
  [undefined, null, 0, false, "", 1, {}, "yes"].map(f).map(String).join("|")
);
```

## prints {"mode":"minify"}: code

```
function f(x){return x?true:void 0;return y}console.log([undefined,null,0,false,"",1,{},"yes"].map(f).map(String).join("|"));
```

## prints {"compress":{"defaults":false,"booleans":true,"comparisons":true,"conditionals":true,"dead_code":true,"evaluate":true,"if_return":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false,"mode":"minify"}: code

```
function f(x){return!!x||void 0}console.log([void 0,null,0,!1,"",1,{},"yes"].map(f).map(String).join("|"));
```

## prints {"mode":"copy"}: code

```

        function f(x) {
          return x ? true : void 0;
          return y;
        }

console.log([undefined,null,0,false,"",1,{},"yes"].map(f).map(String).join("|"));

```
