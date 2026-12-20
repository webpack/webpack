## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] function[94,102] name[103,107] ([107,108] name[108,114] )[114,115] {[116,117] return[118,124] name[125,131] .[131,132] name[132,138] ;[138,139] }[140,141] var[142,145] name[146,150] =[151,152] name[153,159] .[159,160] name[160,166] ([166,167] {[167,168] }[168,169] ,[169,170] this[171,175] )[175,176] ;[176,177] var[178,181] name[182,188] =[189,190] {[191,192] ...[193,196] this[196,200] }[201,202] ;[202,203] name[204,211] .[211,212] name[212,215] ([215,216] name[216,220] .[220,221] name[221,227] ,[227,228] name[229,235] .[235,236] name[236,242] ,[242,243] name[244,248] ([248,249] name[249,259] )[259,260] )[260,261] ;[261,262] name[263,270] .[270,271] name[271,274] ([274,275] name[275,282] .[282,283] name[283,288] ([288,289] name[289,293] ,[293,294] null[295,299] ,[299,300] [[301,302] this[302,306] ][306,307] )[307,308] )[308,309] ;[309,310] name[311,318] .[318,319] name[319,322] ([322,323] name[323,329] .[329,330] name[330,334] ([334,335] name[335,339] )[339,340] .[340,341] name[341,347] </>/<=/>=[348,350] num[351,352] ,[352,353] name[354,358] .[358,359] name[359,368] ([368,369] this[369,373] )[373,374] .[374,375] name[375,382] ([382,383] string[383,395|384,394]="\"leaked\"" )[395,396] ==/!=/===/!==[397,400] +/-[401,402] num[402,403] )[403,404] ;[404,405] end=406
```

## parses: tree

```
Program[0,406] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: FunctionDeclaration[94,141]
    id: Identifier[103,107] name="read"
    params: Identifier[108,114] name="object"
    body: BlockStatement[116,141]
      body: ReturnStatement[118,139]
        argument: MemberExpression[125,138]
          object: Identifier[125,131] name="object"
          property: Identifier[132,138] name="leaked"
  body[2]: VariableDeclaration[142,177] kind="var"
    declarations: VariableDeclarator[146,176]
      id: Identifier[146,150] name="copy"
      init: CallExpression[153,176]
        callee: MemberExpression[153,166]
          object: Identifier[153,159] name="Object"
          property: Identifier[160,166] name="assign"
        arguments[0]: ObjectExpression[167,169]
        arguments[1]: ThisExpression[171,175]
  body[3]: VariableDeclaration[178,203] kind="var"
    declarations: VariableDeclarator[182,202]
      id: Identifier[182,188] name="spread"
      init: ObjectExpression[191,202]
        properties: SpreadElement[193,200]
          argument: ThisExpression[196,200]
  body[4]: ExpressionStatement[204,262]
    expression: CallExpression[204,261]
      callee: MemberExpression[204,215]
        object: Identifier[204,211] name="console"
        property: Identifier[212,215] name="log"
      arguments[0]: MemberExpression[216,227]
        object: Identifier[216,220] name="copy"
        property: Identifier[221,227] name="leaked"
      arguments[1]: MemberExpression[229,242]
        object: Identifier[229,235] name="spread"
        property: Identifier[236,242] name="leaked"
      arguments[2]: CallExpression[244,260]
        callee: Identifier[244,248] name="read"
        arguments: Identifier[249,259] name="globalThis"
  body[5]: ExpressionStatement[263,310]
    expression: CallExpression[263,309]
      callee: MemberExpression[263,274]
        object: Identifier[263,270] name="console"
        property: Identifier[271,274] name="log"
      arguments: CallExpression[275,308]
        callee: MemberExpression[275,288]
          object: Identifier[275,282] name="Reflect"
          property: Identifier[283,288] name="apply"
        arguments[0]: Identifier[289,293] name="read"
        arguments[1]: Literal[295,299] raw="null"
        arguments[2]: ArrayExpression[301,307]
          elements: ThisExpression[302,306]
  body[6]: ExpressionStatement[311,405]
    expression: CallExpression[311,404]
      callee: MemberExpression[311,322]
        object: Identifier[311,318] name="console"
        property: Identifier[319,322] name="log"
      arguments[0]: BinaryExpression[323,352] operator=">="
        left: MemberExpression[323,347]
          object: CallExpression[323,340]
            callee: MemberExpression[323,334]
              object: Identifier[323,329] name="Object"
              property: Identifier[330,334] name="keys"
            arguments: Identifier[335,339] name="read"
          property: Identifier[341,347] name="length"
        right: Literal[351,352] value=0 raw="0"
      arguments[1]: BinaryExpression[354,403] operator="!=="
        left: CallExpression[354,396]
          callee: MemberExpression[354,382]
            object: CallExpression[354,374]
              callee: MemberExpression[354,368]
                object: Identifier[354,358] name="JSON"
                property: Identifier[359,368] name="stringify"
              arguments: ThisExpression[369,373]
            property: Identifier[375,382] name="indexOf"
          arguments: Literal[383,395] value="\"leaked\"" raw="\"\\\"leaked\\\"\""
        right: UnaryExpression[401,403] prefix operator="-"
          argument: Literal[402,403] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;function read(object){return object.leaked}var copy=Object.assign({},this);var spread={...this};console.log(copy.leaked,spread.leaked,read(globalThis));console.log(Reflect.apply(read,null,[this]));console.log(Object.keys(read).length>=0,JSON.stringify(this).indexOf('"leaked"')!==-1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1;function read(object){return object.leaked}var copy=Object.assign({},this),spread={...this};console.log(copy.leaked,spread.leaked,read(globalThis)),console.log(Reflect.apply(read,null,[this])),console.log(Object.keys(read).length>=0,JSON.stringify(this).indexOf('"leaked"')!==-1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1;function read(e){return e.leaked}var copy=Object.assign({},this),spread={...this};console.log(copy.leaked,spread.leaked,read(globalThis)),console.log(Reflect.apply(read,null,[this])),console.log(Object.keys(read).length>=0,JSON.stringify(this).indexOf('"leaked"')!==-1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1;function read(object){return object.leaked}var copy=Object.assign({},this),spread={...this};console.log(copy.leaked,spread.leaked,read(globalThis)),console.log(Reflect.apply(read,null,[this])),console.log(Object.keys(read).length>=0,JSON.stringify(this).indexOf('"leaked"')!==-1);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1
function read(e){return e.leaked}var copy=Object.assign({},this),spread={...this}
console.log(copy.leaked,spread.leaked,read(globalThis))
console.log(Reflect.apply(read,null,[this]))
console.log(Object.keys(read).length>=0,JSON.stringify(this).indexOf('"leaked"')!==-1)

```
