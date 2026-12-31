## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] name[32,35] .[35,36] name[36,40] ([40,41] string[41,46|42,45]="key" )[46,47] ;[47,48] return[50,56] string[57,60|58,59]="k" ;[60,61] }[62,63] delete[64,70] null[71,75] ?.[75,77] name[77,80] ;[80,81] delete[82,88] ([89,90] void[90,94] num[95,96] )[96,97] ?.[97,99] [[99,100] name[100,103] ([103,104] )[104,105] ][105,106] ;[106,107] name[108,115] .[115,116] name[116,119] ([119,120] delete[120,126] null[127,131] ?.[131,133] name[133,134] .[134,135] name[135,136] ([136,137] name[137,140] ([140,141] )[141,142] )[142,143] ,[143,144] delete[145,151] {[152,153] name[154,155] :[155,156] num[157,158] }[159,160] .[160,161] name[161,162] ,[162,163] name[164,167] .[167,168] name[168,174] )[174,175] ;[175,176] var[177,180] name[181,182] =[183,184] {[185,186] name[188,196] :[196,197] function[198,206] ([207,208] )[208,209] {[210,211] name[214,217] .[217,218] name[218,222] ([222,223] string[223,233|224,232]="toString" )[233,234] ;[234,235] return[238,244] string[245,248|246,247]="a" ;[248,249] }[251,252] }[253,254] ;[254,255] name[256,263] .[263,264] name[264,267] ([267,268] delete[268,274] {[275,276] [[277,278] name[278,279] ][279,280] :[280,281] num[282,283] }[284,285] .[285,286] name[286,287] ,[287,288] delete[289,295] {[296,297] name[298,299] :[299,300] name[301,304] .[304,305] name[305,309] ([309,310] string[310,317|311,316]="value" )[317,318] }[319,320] .[320,321] name[321,322] ,[322,323] name[324,327] .[327,328] name[328,332] ([332,333] )[333,334] )[334,335] ;[335,336] try[337,340] {[341,342] delete[344,350] null[351,355] .[355,356] name[356,360] ?.[360,362] name[362,365] ;[365,366] }[367,368] catch[369,374] ([375,376] name[376,377] )[377,378] {[379,380] name[382,389] .[389,390] name[390,393] ([393,394] name[394,395] .[395,396] name[396,400] )[400,401] ;[401,402] }[403,404] end=405
```

## parses: tree

```
Program[0,405] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,63]
    id: Identifier[23,26] name="key"
    body: BlockStatement[29,63]
      body[0]: ExpressionStatement[32,48]
        expression: CallExpression[32,47]
          callee: MemberExpression[32,40]
            object: Identifier[32,35] name="log"
            property: Identifier[36,40] name="push"
          arguments: Literal[41,46] value="key" raw="\"key\""
      body[1]: ReturnStatement[50,61]
        argument: Literal[57,60] value="k" raw="\"k\""
  body[2]: ExpressionStatement[64,81]
    expression: UnaryExpression[64,80] prefix operator="delete"
      argument: ChainExpression[71,80]
        expression: MemberExpression[71,80] optional
          object: Literal[71,75] raw="null"
          property: Identifier[77,80] name="key"
  body[3]: ExpressionStatement[82,107]
    expression: UnaryExpression[82,106] prefix operator="delete"
      argument: ChainExpression[89,106]
        expression: MemberExpression[89,106] computed optional
          object: UnaryExpression[90,96] prefix operator="void"
            argument: Literal[95,96] value=0 raw="0"
          property: CallExpression[100,105]
            callee: Identifier[100,103] name="key"
  body[4]: ExpressionStatement[108,176]
    expression: CallExpression[108,175]
      callee: MemberExpression[108,119]
        object: Identifier[108,115] name="console"
        property: Identifier[116,119] name="log"
      arguments[0]: UnaryExpression[120,143] prefix operator="delete"
        argument: ChainExpression[127,143]
          expression: CallExpression[127,143]
            callee: MemberExpression[127,136]
              object: MemberExpression[127,134] optional
                object: Literal[127,131] raw="null"
                property: Identifier[133,134] name="a"
              property: Identifier[135,136] name="b"
            arguments: CallExpression[137,142]
              callee: Identifier[137,140] name="key"
      arguments[1]: UnaryExpression[145,162] prefix operator="delete"
        argument: MemberExpression[152,162]
          object: ObjectExpression[152,160]
            properties: Property[154,158] kind="init"
              key: Identifier[154,155] name="a"
              value: Literal[157,158] value=1 raw="1"
          property: Identifier[161,162] name="a"
      arguments[2]: MemberExpression[164,174]
        object: Identifier[164,167] name="log"
        property: Identifier[168,174] name="length"
  body[5]: VariableDeclaration[177,255] kind="var"
    declarations: VariableDeclarator[181,254]
      id: Identifier[181,182] name="k"
      init: ObjectExpression[185,254]
        properties: Property[188,252] kind="init"
          key: Identifier[188,196] name="toString"
          value: FunctionExpression[198,252]
            body: BlockStatement[210,252]
              body[0]: ExpressionStatement[214,235]
                expression: CallExpression[214,234]
                  callee: MemberExpression[214,222]
                    object: Identifier[214,217] name="log"
                    property: Identifier[218,222] name="push"
                  arguments: Literal[223,233] value="toString" raw="\"toString\""
              body[1]: ReturnStatement[238,249]
                argument: Literal[245,248] value="a" raw="\"a\""
  body[6]: ExpressionStatement[256,336]
    expression: CallExpression[256,335]
      callee: MemberExpression[256,267]
        object: Identifier[256,263] name="console"
        property: Identifier[264,267] name="log"
      arguments[0]: UnaryExpression[268,287] prefix operator="delete"
        argument: MemberExpression[275,287]
          object: ObjectExpression[275,285]
            properties: Property[277,283] computed kind="init"
              key: Identifier[278,279] name="k"
              value: Literal[282,283] value=1 raw="1"
          property: Identifier[286,287] name="a"
      arguments[1]: UnaryExpression[289,322] prefix operator="delete"
        argument: MemberExpression[296,322]
          object: ObjectExpression[296,320]
            properties: Property[298,318] kind="init"
              key: Identifier[298,299] name="a"
              value: CallExpression[301,318]
                callee: MemberExpression[301,309]
                  object: Identifier[301,304] name="log"
                  property: Identifier[305,309] name="push"
                arguments: Literal[310,317] value="value" raw="\"value\""
          property: Identifier[321,322] name="a"
      arguments[2]: CallExpression[324,334]
        callee: MemberExpression[324,332]
          object: Identifier[324,327] name="log"
          property: Identifier[328,332] name="join"
  body[7]: TryStatement[337,404]
    block: BlockStatement[341,368]
      body: ExpressionStatement[344,366]
        expression: UnaryExpression[344,365] prefix operator="delete"
          argument: ChainExpression[351,365]
            expression: MemberExpression[351,365] optional
              object: MemberExpression[351,360]
                object: Literal[351,355] raw="null"
                property: Identifier[356,360] name="deep"
              property: Identifier[362,365] name="key"
    handler: CatchClause[369,404]
      param: Identifier[376,377] name="e"
      body: BlockStatement[379,404]
        body: ExpressionStatement[382,402]
          expression: CallExpression[382,401]
            callee: MemberExpression[382,393]
              object: Identifier[382,389] name="console"
              property: Identifier[390,393] name="log"
            arguments: MemberExpression[394,400]
              object: Identifier[394,395] name="e"
              property: Identifier[396,400] name="name"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function key() {
  log.push("key");
  return "k";
}
delete null?.key;
delete (void 0)?.[key()];
console.log(delete null?.a.b(key()), delete { a: 1 }.a, log.length);
var k = {
  toString: function () {
    log.push("toString");
    return "a";
  },
};
console.log(delete { [k]: 1 }.a, delete { a: log.push("value") }.a, log.join());
try {
  delete null.deep?.key;
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
var log=[];function key(){log.push("key");return"k"}delete null?.key;delete(void 0)?.[key()];console.log(delete null?.a.b(key()),delete{a:1}.a,log.length);var k={toString:function(){log.push("toString");return"a"}};console.log(delete{[k]:1}.a,delete{a:log.push("value")}.a,log.join());try{delete null.deep?.key}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];console.log(!0,!0,log.length),console.log(delete{[{toString:function(){return log.push("toString"),"a"}}]:1}.a,delete{a:log.push("value")}.a,log.join());try{delete null.deep?.key}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function key(){return log.push("key"),"k"}console.log(!0,!0,log.length);var k={toString:function(){return log.push("toString"),"a"}};console.log(delete{[k]:1}.a,delete{a:log.push("value")}.a,log.join());try{delete null.deep?.key}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
var log=[];console.log(!0,!0,log.length),console.log(delete{[{toString:function(){return log.push("toString"),"a"}}]:1}.a,delete{a:log.push("value")}.a,log.join());try{delete null.deep?.key}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
var log=[];console.log(!0,!0,log.length),console.log(delete{[{toString:function(){return log.push("toString"),"a"}}]:1}.a,delete{a:log.push("value")}.a,log.join());try{delete null.deep?.key}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
var log = [];
function key() {
	log.push("key");
	return "k";
}
delete null?.key;
delete (void 0)?.[key()];
console.log(delete null?.a.b(key()), delete { a: 1 }.a, log.length);
var k = {
	toString: function () {
		log.push("toString");
		return "a";
	}
};
console.log(delete { [k]: 1 }.a, delete { a: log.push("value") }.a, log.join());
try {
	delete null.deep?.key;
} catch (e) {
	console.log(e.name);
}

```
