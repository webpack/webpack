## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] num[14,15] ,[15,16] num[17,18] ][18,19] ;[19,20] function[21,29] name[30,34] ([34,35] )[35,36] {[37,38] name[40,47] .[47,48] name[48,51] ([51,52] this[52,56] &&[57,59] this[60,64] .[64,65] name[65,69] ,[69,70] name[71,76] .[76,77] name[77,86] .[86,87] name[87,92] .[92,93] name[93,97] ([97,98] name[98,107] )[107,108] )[108,109] ;[109,110] }[111,112] var[113,116] name[117,122] =[123,124] {[125,126] name[127,131] :[131,132] string[133,140|134,139]="owner" ,[140,141] name[142,146] :[146,147] name[148,152] }[153,154] ;[154,155] name[156,160] .[160,161] name[161,166] ([166,167] name[167,172] ,[172,173] [[174,175] num[175,176] ,[176,177] num[178,179] ][179,180] )[180,181] ;[181,182] name[183,187] .[187,188] name[188,193] ([193,194] name[194,199] ,[199,200] [[201,202] ][202,203] )[203,204] ;[204,205] name[206,210] .[210,211] name[211,216] ([216,217] name[217,222] ,[222,223] [[224,225] num[225,226] ,[226,227] ...[228,231] name[231,237] ,[237,238] num[239,240] ][240,241] )[241,242] ;[242,243] name[244,248] .[248,249] name[249,254] ([254,255] name[255,260] ,[260,261] name[262,268] )[268,269] ;[269,270] name[271,275] .[275,276] name[276,281] ([281,282] name[282,287] ,[287,288] [[289,290] num[290,291] ,[291,292] ,[293,294] num[295,296] ][296,297] )[297,298] ;[298,299] name[300,305] .[305,306] name[306,310] .[310,311] name[311,316] ([316,317] null[317,321] ,[321,322] [[323,324] typeof[324,330] function[331,339] ([340,341] )[341,342] {[343,344] }[344,345] ,[345,346] {[347,348] name[349,350] :[350,351] num[352,353] }[354,355] .[355,356] name[356,357] ][357,358] )[358,359] ;[359,360] name[361,368] .[368,369] name[369,372] .[372,373] name[373,378] ([378,379] name[379,386] ,[386,387] [[388,389] num[389,390] ,[390,391] ...[392,395] [[395,396] num[396,397] ,[397,398] num[399,400] ][400,401] ,[401,402] num[403,404] ][404,405] )[405,406] ;[406,407] end=408
```

## parses: tree

```
Program[0,408] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,10] name="values"
      init: ArrayExpression[13,19]
        elements[0]: Literal[14,15] value=2 raw="2"
        elements[1]: Literal[17,18] value=3 raw="3"
  body[1]: FunctionDeclaration[21,112]
    id: Identifier[30,34] name="show"
    body: BlockStatement[37,112]
      body: ExpressionStatement[40,110]
        expression: CallExpression[40,109]
          callee: MemberExpression[40,51]
            object: Identifier[40,47] name="console"
            property: Identifier[48,51] name="log"
          arguments[0]: LogicalExpression[52,69] operator="&&"
            left: ThisExpression[52,56]
            right: MemberExpression[60,69]
              object: ThisExpression[60,64]
              property: Identifier[65,69] name="name"
          arguments[1]: CallExpression[71,108]
            callee: MemberExpression[71,97]
              object: MemberExpression[71,92]
                object: MemberExpression[71,86]
                  object: Identifier[71,76] name="Array"
                  property: Identifier[77,86] name="prototype"
                property: Identifier[87,92] name="slice"
              property: Identifier[93,97] name="call"
            arguments: Identifier[98,107] name="arguments"
  body[2]: VariableDeclaration[113,155] kind="var"
    declarations: VariableDeclarator[117,154]
      id: Identifier[117,122] name="owner"
      init: ObjectExpression[125,154]
        properties[0]: Property[127,140] kind="init"
          key: Identifier[127,131] name="name"
          value: Literal[133,140] value="owner" raw="\"owner\""
        properties[1]: Property[142,152] kind="init"
          key: Identifier[142,146] name="show"
          value: Identifier[148,152] name="show"
  body[3]: ExpressionStatement[156,182]
    expression: CallExpression[156,181]
      callee: MemberExpression[156,166]
        object: Identifier[156,160] name="show"
        property: Identifier[161,166] name="apply"
      arguments[0]: Identifier[167,172] name="owner"
      arguments[1]: ArrayExpression[174,180]
        elements[0]: Literal[175,176] value=1 raw="1"
        elements[1]: Literal[178,179] value=2 raw="2"
  body[4]: ExpressionStatement[183,205]
    expression: CallExpression[183,204]
      callee: MemberExpression[183,193]
        object: Identifier[183,187] name="show"
        property: Identifier[188,193] name="apply"
      arguments[0]: Identifier[194,199] name="owner"
      arguments[1]: ArrayExpression[201,203]
  body[5]: ExpressionStatement[206,243]
    expression: CallExpression[206,242]
      callee: MemberExpression[206,216]
        object: Identifier[206,210] name="show"
        property: Identifier[211,216] name="apply"
      arguments[0]: Identifier[217,222] name="owner"
      arguments[1]: ArrayExpression[224,241]
        elements[0]: Literal[225,226] value=1 raw="1"
        elements[1]: SpreadElement[228,237]
          argument: Identifier[231,237] name="values"
        elements[2]: Literal[239,240] value=4 raw="4"
  body[6]: ExpressionStatement[244,270]
    expression: CallExpression[244,269]
      callee: MemberExpression[244,254]
        object: Identifier[244,248] name="show"
        property: Identifier[249,254] name="apply"
      arguments[0]: Identifier[255,260] name="owner"
      arguments[1]: Identifier[262,268] name="values"
  body[7]: ExpressionStatement[271,299]
    expression: CallExpression[271,298]
      callee: MemberExpression[271,281]
        object: Identifier[271,275] name="show"
        property: Identifier[276,281] name="apply"
      arguments[0]: Identifier[282,287] name="owner"
      arguments[1]: ArrayExpression[289,297]
        elements[0]: Literal[290,291] value=1 raw="1"
        elements[1]: null
        elements[2]: Literal[295,296] value=3 raw="3"
  body[8]: ExpressionStatement[300,360]
    expression: CallExpression[300,359]
      callee: MemberExpression[300,316]
        object: MemberExpression[300,310]
          object: Identifier[300,305] name="owner"
          property: Identifier[306,310] name="show"
        property: Identifier[311,316] name="apply"
      arguments[0]: Literal[317,321] raw="null"
      arguments[1]: ArrayExpression[323,358]
        elements[0]: UnaryExpression[324,345] prefix operator="typeof"
          argument: FunctionExpression[331,345]
            body: BlockStatement[343,345]
        elements[1]: MemberExpression[347,357]
          object: ObjectExpression[347,355]
            properties: Property[349,353] kind="init"
              key: Identifier[349,350] name="a"
              value: Literal[352,353] value=1 raw="1"
          property: Identifier[356,357] name="a"
  body[9]: ExpressionStatement[361,407]
    expression: CallExpression[361,406]
      callee: MemberExpression[361,378]
        object: MemberExpression[361,372]
          object: Identifier[361,368] name="console"
          property: Identifier[369,372] name="log"
        property: Identifier[373,378] name="apply"
      arguments[0]: Identifier[379,386] name="console"
      arguments[1]: ArrayExpression[388,405]
        elements[0]: Literal[389,390] value=1 raw="1"
        elements[1]: SpreadElement[392,401]
          argument: ArrayExpression[395,401]
            elements[0]: Literal[396,397] value=2 raw="2"
            elements[1]: Literal[399,400] value=3 raw="3"
        elements[2]: Literal[403,404] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
var values = [2, 3];
function show() {
  console.log(this && this.name, Array.prototype.slice.call(arguments));
}
var owner = { name: "owner", show: show };
show.apply(owner, [1, 2]);
show.apply(owner, []);
show.apply(owner, [1, ...values, 4]);
show.apply(owner, values);
show.apply(owner, [1, , 3]);
owner.show.apply(null, [typeof function () {}, { a: 1 }.a]);
console.log.apply(console, [1, ...[2, 3], 4]);
```

## prints {"mode":"minify"}: code

```
var values=[2,3];function show(){console.log(this&&this.name,Array.prototype.slice.call(arguments))}var owner={name:"owner",show:show};show.apply(owner,[1,2]);show.apply(owner,[]);show.apply(owner,[1,...values,4]);show.apply(owner,values);show.apply(owner,[1,,3]);owner.show.apply(null,[typeof function(){},{a:1}.a]);console.log.apply(console,[1,...[2,3],4]);
```

## prints {"mode":"minify","compress":{"toplevel":true,"unsafe":true},"mangle":false}: code

```
var values=[2,3];function show(){console.log(this&&this.name,Array.prototype.slice.call(arguments))}var owner={name:"owner",show:show};show.call(owner,1,2),show.call(owner),show.call(owner,1,...values,4),show.apply(owner,values),show.apply(owner,[1,,3]),owner.show.call(null,"function",1),console.log.call(console,1,2,3,4);
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
var values=[2,3];function show(){console.log(this&&this.name,Array.prototype.slice.call(arguments))}var owner={name:"owner",show:show};show.call(owner,1,2),show.call(owner),show.call(owner,1,...values,4),show.apply(owner,values),show.apply(owner,[1,,3]),owner.show.call(null,"function",1),console.log.call(console,1,2,3,4);
```

## prints {"mode":"copy"}: code

```
var values = [2, 3];
function show() {
	console.log(this && this.name, Array.prototype.slice.call(arguments));
}
var owner = { name: "owner", show: show };
show.apply(owner, [1, 2]);
show.apply(owner, []);
show.apply(owner, [1, ...values, 4]);
show.apply(owner, values);
show.apply(owner, [1, , 3]);
owner.show.apply(null, [typeof function () {}, { a: 1 }.a]);
console.log.apply(console, [1, ...[2, 3], 4]);

```
