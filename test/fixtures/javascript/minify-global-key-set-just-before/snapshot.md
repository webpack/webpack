## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,26] ([26,27] name[27,30] )[30,31] {[32,33] name[35,40] ++/--[40,42] ;[42,43] return[45,51] name[52,55] ;[55,56] }[57,58] name[59,62] name[63,67] =[68,69] string[70,76|71,75]="_foo" ,[76,77] name[79,85] =[86,87] {[88,89] [[90,91] name[91,95] ][95,96] :[96,97] string[98,103|99,102]="bar" }[104,105] ;[105,106] name[107,110] name[111,115] =[116,117] string[118,124|119,123]="_foo" ,[124,125] name[127,131] =[132,133] new[134,137] ([138,139] class[139,144] {[145,146] name[149,152] [[153,154] name[154,158] ][158,159] ([159,160] )[160,161] {[162,163] return[167,173] string[174,179|175,178]="got" ;[179,180] }[183,184] }[186,187] )[187,188] ([188,189] )[189,190] ;[190,191] name[192,195] name[196,201] =[202,203] string[204,210|205,209]="_foo" ,[210,211] name[213,217] =[218,219] class[220,225] {[226,227] name[230,236] [[237,238] name[238,243] ][243,244] =[245,246] string[247,255|248,254]="static" ;[255,256] }[258,259] ;[259,260] name[261,264] name[265,269] =[270,271] string[272,278|273,277]="_foo" ,[278,279] name[281,286] =[287,288] {[289,290] name[291,296] :[296,297] name[298,300] ([300,301] string[301,304|302,303]="x" )[304,305] ,[305,306] [[307,308] name[308,312] ][312,313] :[313,314] string[315,321|316,320]="kept" }[322,323] ;[323,324] name[325,328] name[329,333] =[334,335] string[336,342|337,341]="_foo" ,[342,343] name[345,353] =[354,355] class[356,361] extends[362,369] name[370,376] {[377,378] [[381,382] name[382,386] ][386,387] ([387,388] )[388,389] {[390,391] }[391,392] }[394,395] ;[395,396] name[397,404] .[404,405] name[405,408] ([408,409] name[411,417] [[417,418] name[418,420] ([420,421] string[421,427|422,426]="_foo" )[427,428] ][428,429] ,[429,430] name[432,436] .[436,437] name[437,441] ,[441,442] name[444,448] .[448,449] name[449,453] ,[453,454] name[456,461] .[461,462] name[462,466] ,[466,467] typeof[469,475] name[476,484] .[484,485] name[485,494] .[494,495] name[495,499] ,[499,500] name[502,507] )[508,509] ;[509,510] end=511
```

## parses: tree

```
Program[0,511] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,58]
    id: Identifier[24,26] name="id"
    params: Identifier[27,30] name="key"
    body: BlockStatement[32,58]
      body[0]: ExpressionStatement[35,43]
        expression: UpdateExpression[35,42] operator="++"
          argument: Identifier[35,40] name="calls"
      body[1]: ReturnStatement[45,56]
        argument: Identifier[52,55] name="key"
  body[2]: VariableDeclaration[59,106] kind="let"
    declarations[0]: VariableDeclarator[63,76]
      id: Identifier[63,67] name="prop"
      init: Literal[70,76] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[79,105]
      id: Identifier[79,85] name="object"
      init: ObjectExpression[88,105]
        properties: Property[90,103] computed kind="init"
          key: Identifier[91,95] name="prop"
          value: Literal[98,103] value="bar" raw="\"bar\""
  body[3]: VariableDeclaration[107,191] kind="let"
    declarations[0]: VariableDeclarator[111,124]
      id: Identifier[111,115] name="name"
      init: Literal[118,124] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[127,190]
      id: Identifier[127,131] name="made"
      init: NewExpression[134,190]
        callee: ClassExpression[139,187]
          body: ClassBody[145,187]
            body: MethodDefinition[149,184] computed kind="get"
              key: Identifier[154,158] name="name"
              value: FunctionExpression[159,184]
                body: BlockStatement[162,184]
                  body: ReturnStatement[167,180]
                    argument: Literal[174,179] value="got" raw="\"got\""
  body[4]: VariableDeclaration[192,260] kind="let"
    declarations[0]: VariableDeclarator[196,210]
      id: Identifier[196,201] name="field"
      init: Literal[204,210] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[213,259]
      id: Identifier[213,217] name="held"
      init: ClassExpression[220,259]
        body: ClassBody[226,259]
          body: PropertyDefinition[230,256] computed static
            key: Identifier[238,243] name="field"
            value: Literal[247,255] value="static" raw="\"static\""
  body[5]: VariableDeclaration[261,324] kind="let"
    declarations[0]: VariableDeclarator[265,278]
      id: Identifier[265,269] name="late"
      init: Literal[272,278] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[281,323]
      id: Identifier[281,286] name="later"
      init: ObjectExpression[289,323]
        properties[0]: Property[291,305] kind="init"
          key: Identifier[291,296] name="first"
          value: CallExpression[298,305]
            callee: Identifier[298,300] name="id"
            arguments: Literal[301,304] value="x" raw="\"x\""
        properties[1]: Property[307,321] computed kind="init"
          key: Identifier[308,312] name="late"
          value: Literal[315,321] value="kept" raw="\"kept\""
  body[6]: VariableDeclaration[325,396] kind="let"
    declarations[0]: VariableDeclarator[329,342]
      id: Identifier[329,333] name="base"
      init: Literal[336,342] value="_foo" raw="\"_foo\""
    declarations[1]: VariableDeclarator[345,395]
      id: Identifier[345,353] name="heritage"
      init: ClassExpression[356,395]
        superClass: Identifier[370,376] name="Object"
        body: ClassBody[377,395]
          body: MethodDefinition[381,392] computed kind="method"
            key: Identifier[382,386] name="base"
            value: FunctionExpression[387,392]
              body: BlockStatement[390,392]
  body[7]: ExpressionStatement[397,510]
    expression: CallExpression[397,509]
      callee: MemberExpression[397,408]
        object: Identifier[397,404] name="console"
        property: Identifier[405,408] name="log"
      arguments[0]: MemberExpression[411,429] computed
        object: Identifier[411,417] name="object"
        property: CallExpression[418,428]
          callee: Identifier[418,420] name="id"
          arguments: Literal[421,427] value="_foo" raw="\"_foo\""
      arguments[1]: MemberExpression[432,441]
        object: Identifier[432,436] name="made"
        property: Identifier[437,441] name="_foo"
      arguments[2]: MemberExpression[444,453]
        object: Identifier[444,448] name="held"
        property: Identifier[449,453] name="_foo"
      arguments[3]: MemberExpression[456,466]
        object: Identifier[456,461] name="later"
        property: Identifier[462,466] name="_foo"
      arguments[4]: UnaryExpression[469,499] prefix operator="typeof"
        argument: MemberExpression[476,499]
          object: MemberExpression[476,494]
            object: Identifier[476,484] name="heritage"
            property: Identifier[485,494] name="prototype"
          property: Identifier[495,499] name="_foo"
      arguments[5]: Identifier[502,507] name="calls"
```

## prints {"mode":"minify"}: code

```
var calls=0;function id(key){calls++;return key}let prop="_foo",object={[prop]:"bar"};let name="_foo",made=new class{get[name](){return"got"}};let field="_foo",held=class{static[field]="static"};let late="_foo",later={first:id("x"),[late]:"kept"};let base="_foo",heritage=class extends Object{[base](){}};console.log(object[id("_foo")],made._foo,held._foo,later._foo,typeof heritage.prototype._foo,calls);
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
var calls=0;function id(key){return calls++,key}let prop="_foo",object={_foo:"bar"},name="_foo",made=new class{get _foo(){return"got"}},field="_foo",held=class{static _foo="static"},late="_foo",later={first:id("x"),[late]:"kept"},base="_foo",heritage=class extends Object{[base](){}};console.log(object[id("_foo")],made._foo,held._foo,later._foo,typeof heritage.prototype._foo,calls);
```

## prints {"mode":"minify","sourceType":"script","compress":{}}: code

```
var calls=0;function id(e){return calls++,e}let prop="_foo",object={_foo:"bar"},name="_foo",made=new class{get _foo(){return"got"}},field="_foo",held=class{static _foo="static"},late="_foo",later={first:id("x"),[late]:"kept"},base="_foo",heritage=class extends Object{[base](){}};console.log(object[id("_foo")],made._foo,held._foo,later._foo,typeof heritage.prototype._foo,calls);
```
