## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] name[35,40] ;[40,41] }[42,43] name[44,51] .[51,52] name[52,55] ([55,56] name[56,64] ([64,65] [[65,66] ,[66,67] num[68,69] ][69,70] .[70,71] name[71,77] ==/!=/===/!==[78,81] num[82,83] )[83,84] .[84,85] name[85,91] )[91,92] ;[92,93] function[95,103] name[104,112] ([112,113] name[113,117] ,[117,118] name[119,124] )[124,125] {[126,127] return[129,135] !/~[136,137] ([137,138] ([138,139] name[139,143] ??[144,146] num[147,149] )[149,150] ==/!=/===/!==[151,154] ([155,156] typeof[156,162] name[163,168] </>/<=/>=[169,170] string[171,174|172,173]="u" )[174,175] )[175,176] ;[176,177] }[178,179] name[180,187] .[187,188] name[188,191] ([191,192] name[194,202] ([202,203] num[203,205] )[205,206] ,[206,207] name[209,217] ([217,218] false[218,223] )[223,224] ,[224,225] name[227,235] ([235,236] true[236,240] )[240,241] ,[241,242] name[244,252] ([252,253] false[253,258] ,[258,259] num[260,261] )[261,262] ,[262,263] name[265,273] ([273,274] true[274,278] ,[278,279] string[280,287|281,286]="value" )[287,288] )[289,290] ;[290,291] function[293,301] name[302,313] ([313,314] )[314,315] {[316,317] return[319,325] !/~[326,327] ([327,328] typeof[328,334] name[335,346] </>/<=/>=[347,348] string[349,352|350,351]="u" )[352,353] ;[353,354] }[355,356] name[357,364] .[364,365] name[365,368] ([368,369] name[369,380] ([380,381] )[381,382] )[382,383] ;[383,384] end=385
```

## parses: tree

```
Program[0,385] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,17] name="identity"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,43]
      body: ReturnStatement[28,41]
        argument: Identifier[35,40] name="value"
  body[1]: ExpressionStatement[44,93]
    expression: CallExpression[44,92]
      callee: MemberExpression[44,55]
        object: Identifier[44,51] name="console"
        property: Identifier[52,55] name="log"
      arguments: MemberExpression[56,91]
        object: CallExpression[56,84]
          callee: Identifier[56,64] name="identity"
          arguments: BinaryExpression[65,83] operator="==="
            left: MemberExpression[65,77]
              object: ArrayExpression[65,70]
                elements[0]: null
                elements[1]: Literal[68,69] value=0 raw="0"
              property: Identifier[71,77] name="length"
            right: Literal[82,83] value=2 raw="2"
        property: Identifier[85,91] name="length"
  body[2]: FunctionDeclaration[95,179]
    id: Identifier[104,112] name="relation"
    params[0]: Identifier[113,117] name="left"
    params[1]: Identifier[119,124] name="value"
    body: BlockStatement[126,179]
      body: ReturnStatement[129,177]
        argument: UnaryExpression[136,176] prefix operator="!"
          argument: BinaryExpression[138,175] operator="==="
            left: LogicalExpression[139,149] operator="??"
              left: Identifier[139,143] name="left"
              right: Literal[147,149] value=16 raw="16"
            right: BinaryExpression[156,174] operator=">"
              left: UnaryExpression[156,168] prefix operator="typeof"
                argument: Identifier[163,168] name="value"
              right: Literal[171,174] value="u" raw="\"u\""
  body[3]: ExpressionStatement[180,291]
    expression: CallExpression[180,290]
      callee: MemberExpression[180,191]
        object: Identifier[180,187] name="console"
        property: Identifier[188,191] name="log"
      arguments[0]: CallExpression[194,206]
        callee: Identifier[194,202] name="relation"
        arguments: Literal[203,205] value=16 raw="16"
      arguments[1]: CallExpression[209,224]
        callee: Identifier[209,217] name="relation"
        arguments: Literal[218,223] value=false raw="false"
      arguments[2]: CallExpression[227,241]
        callee: Identifier[227,235] name="relation"
        arguments: Literal[236,240] value=true raw="true"
      arguments[3]: CallExpression[244,262]
        callee: Identifier[244,252] name="relation"
        arguments[0]: Literal[253,258] value=false raw="false"
        arguments[1]: Literal[260,261] value=0 raw="0"
      arguments[4]: CallExpression[265,288]
        callee: Identifier[265,273] name="relation"
        arguments[0]: Literal[274,278] value=true raw="true"
        arguments[1]: Literal[280,287] value="value" raw="\"value\""
  body[4]: FunctionDeclaration[293,356]
    id: Identifier[302,313] name="missingType"
    body: BlockStatement[316,356]
      body: ReturnStatement[319,354]
        argument: UnaryExpression[326,353] prefix operator="!"
          argument: BinaryExpression[328,352] operator=">"
            left: UnaryExpression[328,346] prefix operator="typeof"
              argument: Identifier[335,346] name="notDeclared"
            right: Literal[349,352] value="u" raw="\"u\""
  body[5]: ExpressionStatement[357,384]
    expression: CallExpression[357,383]
      callee: MemberExpression[357,368]
        object: Identifier[357,364] name="console"
        property: Identifier[365,368] name="log"
      arguments: CallExpression[369,382]
        callee: Identifier[369,380] name="missingType"
```

## prints {"mode":"beautify"}: code

```
function identity(value) {
  return value;
}
console.log(identity([, 0].length === 2).length);

function relation(left, value) {
  return !((left ?? 16) === typeof value > "u");
}
console.log(
  relation(16),
  relation(false),
  relation(true),
  relation(false, 0),
  relation(true, "value")
);

function missingType() {
  return !(typeof notDeclared > "u");
}
console.log(missingType());
```

## prints {"mode":"minify"}: code

```
function identity(value){return value}console.log(identity([,0].length===2).length);function relation(left,value){return!((left??16)===typeof value>"u")}console.log(relation(16),relation(false),relation(true),relation(false,0),relation(true,"value"));function missingType(){return!(typeof notDeclared>"u")}console.log(missingType());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":true}: code

```
console.log((!0).length);function relation(left,value){return(left??16)!==typeof value>`u`}console.log(relation(16),relation(!1),relation(!0),!1,!0),console.log(!(typeof notDeclared>`u`));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"module":true}: code

```
console.log((!0).length);function e(e,n){return(e??16)!==typeof n>`u`}console.log(e(16),e(!1),e(!0),!1,!0),console.log(!(typeof notDeclared>`u`));
```

## prints {"mode":"copy"}: code

```
function identity(value) {
	return value;
}
console.log(identity([, 0].length === 2).length);

function relation(left, value) {
	return !((left ?? 16) === (typeof value > "u"));
}
console.log(
	relation(16),
	relation(false),
	relation(true),
	relation(false, 0),
	relation(true, "value")
);

function missingType() {
	return !(typeof notDeclared > "u");
}
console.log(missingType());

```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{},"mangle":false,"format":{"braces":true}}: code

```
console.log((!0).length);function relation(left,value){return(left??16)!==typeof value>`u`}console.log(relation(16),relation(!1),relation(!0),!1,!0),console.log(!(typeof notDeclared>`u`));
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{},"mangle":false,"format":{"braces":true,"ecma":2020}}: code

```
console.log((!0).length);function relation(left,value){return(left??16)!==typeof value>`u`}console.log(relation(16),relation(!1),relation(!0),!1,!0),console.log(!(typeof notDeclared>`u`));
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{},"mangle":true,"format":{"braces":true}}: code

```
console.log((!0).length);function e(e,n){return(e??16)!==typeof n>`u`}console.log(e(16),e(!1),e(!0),!1,!0),console.log(!(typeof notDeclared>`u`));
```

## prints {"mode":"minify","ecma":2020,"module":true,"compress":{},"mangle":true,"format":{"braces":true,"ecma":2020}}: code

```
console.log((!0).length);function e(e,n){return(e??16)!==typeof n>`u`}console.log(e(16),e(!1),e(!0),!1,!0),console.log(!(typeof notDeclared>`u`));
```
