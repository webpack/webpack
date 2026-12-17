## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] var[94,97] name[98,103] =[104,105] this[106,110] ;[110,111] var[112,115] name[116,120] =[121,122] name[123,128] ;[128,129] name[130,137] .[137,138] name[138,141] ([141,142] name[142,146] .[146,147] name[147,153] ,[153,154] string[155,163|156,162]="leaked" in[164,166] name[167,172] )[172,173] ;[173,174] name[175,182] .[182,183] name[183,186] ([186,187] this[187,191] [[191,192] string[192,197|193,196]="lea" +/-[198,199] string[200,205|201,204]="ked" ][205,206] ,[206,207] this[208,212] .[212,213] name[213,227] ([227,228] string[228,236|229,235]="leaked" )[236,237] )[237,238] ;[238,239] var[240,243] name[244,247] =[248,249] string[250,258|251,257]="leaked" ;[258,259] name[260,267] .[267,268] name[268,271] ([271,272] this[272,276] [[276,277] name[277,280] ][280,281] ,[281,282] name[283,289] .[289,290] name[290,294] ([294,295] this[295,299] )[299,300] .[300,301] name[301,308] ([308,309] string[309,317|310,316]="leaked" )[317,318] ==/!=/===/!==[319,322] +/-[323,324] num[324,325] )[325,326] ;[326,327] var[328,331] name[332,337] =[338,339] num[340,341] ;[341,342] for[343,346] ([347,348] var[348,351] name[352,356] in[357,359] this[360,364] )[364,365] if[366,368] ([369,370] name[370,374] ==/!=/===/!==[375,378] string[379,387|380,386]="leaked" )[387,388] name[389,394] ++/--[394,396] ;[396,397] name[398,405] .[405,406] name[406,409] ([409,410] name[410,415] )[415,416] ;[416,417] var[418,421] name[422,426] ;[426,427] ([428,429] {[429,430] name[431,437] :[437,438] name[439,443] }[444,445] =[446,447] this[448,452] )[452,453] ;[453,454] name[455,462] .[462,463] name[463,466] ([466,467] name[467,471] )[471,472] ;[472,473] end=474
```

## parses: tree

```
Program[0,474] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: VariableDeclaration[94,111] kind="var"
    declarations: VariableDeclarator[98,110]
      id: Identifier[98,103] name="alias"
      init: ThisExpression[106,110]
  body[2]: VariableDeclaration[112,129] kind="var"
    declarations: VariableDeclarator[116,128]
      id: Identifier[116,120] name="next"
      init: Identifier[123,128] name="alias"
  body[3]: ExpressionStatement[130,174]
    expression: CallExpression[130,173]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments[0]: MemberExpression[142,153]
        object: Identifier[142,146] name="next"
        property: Identifier[147,153] name="leaked"
      arguments[1]: BinaryExpression[155,172] operator="in"
        left: Literal[155,163] value="leaked" raw="\"leaked\""
        right: Identifier[167,172] name="alias"
  body[4]: ExpressionStatement[175,239]
    expression: CallExpression[175,238]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments[0]: MemberExpression[187,206] computed
        object: ThisExpression[187,191]
        property: BinaryExpression[192,205] operator="+"
          left: Literal[192,197] value="lea" raw="\"lea\""
          right: Literal[200,205] value="ked" raw="\"ked\""
      arguments[1]: CallExpression[208,237]
        callee: MemberExpression[208,227]
          object: ThisExpression[208,212]
          property: Identifier[213,227] name="hasOwnProperty"
        arguments: Literal[228,236] value="leaked" raw="\"leaked\""
  body[5]: VariableDeclaration[240,259] kind="var"
    declarations: VariableDeclarator[244,258]
      id: Identifier[244,247] name="key"
      init: Literal[250,258] value="leaked" raw="\"leaked\""
  body[6]: ExpressionStatement[260,327]
    expression: CallExpression[260,326]
      callee: MemberExpression[260,271]
        object: Identifier[260,267] name="console"
        property: Identifier[268,271] name="log"
      arguments[0]: MemberExpression[272,281] computed
        object: ThisExpression[272,276]
        property: Identifier[277,280] name="key"
      arguments[1]: BinaryExpression[283,325] operator="!=="
        left: CallExpression[283,318]
          callee: MemberExpression[283,308]
            object: CallExpression[283,300]
              callee: MemberExpression[283,294]
                object: Identifier[283,289] name="Object"
                property: Identifier[290,294] name="keys"
              arguments: ThisExpression[295,299]
            property: Identifier[301,308] name="indexOf"
          arguments: Literal[309,317] value="leaked" raw="\"leaked\""
        right: UnaryExpression[323,325] prefix operator="-"
          argument: Literal[324,325] value=1 raw="1"
  body[7]: VariableDeclaration[328,342] kind="var"
    declarations: VariableDeclarator[332,341]
      id: Identifier[332,337] name="found"
      init: Literal[340,341] value=0 raw="0"
  body[8]: ForInStatement[343,397]
    left: VariableDeclaration[348,356] kind="var"
      declarations: VariableDeclarator[352,356]
        id: Identifier[352,356] name="name"
    right: ThisExpression[360,364]
    body: IfStatement[366,397]
      test: BinaryExpression[370,387] operator="==="
        left: Identifier[370,374] name="name"
        right: Literal[379,387] value="leaked" raw="\"leaked\""
      consequent: ExpressionStatement[389,397]
        expression: UpdateExpression[389,396] operator="++"
          argument: Identifier[389,394] name="found"
  body[9]: ExpressionStatement[398,417]
    expression: CallExpression[398,416]
      callee: MemberExpression[398,409]
        object: Identifier[398,405] name="console"
        property: Identifier[406,409] name="log"
      arguments: Identifier[410,415] name="found"
  body[10]: VariableDeclaration[418,427] kind="var"
    declarations: VariableDeclarator[422,426]
      id: Identifier[422,426] name="read"
  body[11]: ExpressionStatement[428,454]
    expression: AssignmentExpression[429,452] operator="="
      left: ObjectPattern[429,445]
        properties: Property[431,443] kind="init"
          key: Identifier[431,437] name="leaked"
          value: Identifier[439,443] name="read"
      right: ThisExpression[448,452]
  body[12]: ExpressionStatement[455,473]
    expression: CallExpression[455,472]
      callee: MemberExpression[455,466]
        object: Identifier[455,462] name="console"
        property: Identifier[463,466] name="log"
      arguments: Identifier[467,471] name="read"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;var alias=this;var next=alias;console.log(next.leaked,"leaked"in alias);console.log(this["lea"+"ked"],this.hasOwnProperty("leaked"));var key="leaked";console.log(this[key],Object.keys(this).indexOf("leaked")!==-1);var found=0;for(var name in this)if(name==="leaked")found++;console.log(found);var read;({leaked:read}=this);console.log(read);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1,alias=this,next=alias,read;console.log(next.leaked,"leaked"in alias),console.log(this.leaked,this.hasOwnProperty("leaked"));var key="leaked";console.log(this[key],Object.keys(this).indexOf("leaked")!==-1);var found=0;for(var name in this)name==="leaked"&&found++;console.log(found),({leaked:read}=this),console.log(read);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1,alias=this,next=alias,read;console.log(next.leaked,"leaked"in alias),console.log(this.leaked,this.hasOwnProperty("leaked"));var key="leaked";console.log(this[key],Object.keys(this).indexOf("leaked")!==-1);var found=0;for(var name in this)name==="leaked"&&found++;console.log(found),({leaked:read}=this),console.log(read);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1,alias=this,next=alias,read;console.log(next.leaked,"leaked"in alias),console.log(this.leaked,this.hasOwnProperty("leaked"));var key="leaked";console.log(this[key],Object.keys(this).indexOf("leaked")!==-1);var found=0;for(var name in this)name==="leaked"&&found++;console.log(found),({leaked:read}=this),console.log(read);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1,alias=this,next=alias,read
console.log(next.leaked,"leaked"in alias)
console.log(this.leaked,this.hasOwnProperty("leaked"))
var key="leaked"
console.log(this[key],Object.keys(this).indexOf("leaked")!==-1)
var found=0
for(var name in this)name==="leaked"&&found++
console.log(found);({leaked:read}=this)
console.log(read)

```
