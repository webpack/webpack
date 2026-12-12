## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,24] ,[24,25] name[26,31] )[31,32] {[33,34] return[36,42] name[43,50] .[50,51] name[51,58] ?[59,60] name[61,66] :[67,68] name[69,76] .[76,77] name[77,84] ;[84,85] }[86,87] function[88,96] name[97,103] ([103,104] name[104,111] )[111,112] {[113,114] return[116,122] name[123,130] .[130,131] name[131,132] .[132,133] name[133,134] ?[135,136] name[137,144] .[144,145] name[145,146] .[146,147] name[147,148] +/-[149,150] num[151,152] :[153,154] name[155,162] .[162,163] name[163,164] .[164,165] name[165,166] ;[166,167] }[168,169] var[170,173] name[174,181] =[182,183] {[184,185] name[187,192] :[192,193] num[194,195] ,[195,196] name[198,201] name[202,206] ([206,207] )[207,208] {[209,210] return[213,219] ++/--[220,222] this[222,226] .[226,227] name[227,232] ;[232,233] }[235,236] }[237,238] ;[238,239] function[240,248] name[249,255] ([255,256] name[256,261] )[261,262] {[263,264] return[266,272] name[273,280] .[280,281] name[281,285] ?[286,287] name[288,293] :[294,295] name[296,303] .[303,304] name[304,308] ;[308,309] }[310,311] name[312,319] .[319,320] name[320,323] ([323,324] name[326,333] ([333,334] {[334,335] name[336,343] :[343,344] true[345,349] }[350,351] ,[351,352] string[353,357|354,356]="on" )[357,358] ,[358,359] name[361,368] ([368,369] {[369,370] name[371,378] :[378,379] num[380,381] }[382,383] ,[383,384] string[385,389|386,388]="on" )[389,390] ,[390,391] name[393,399] ([399,400] {[400,401] name[402,403] :[403,404] {[405,406] name[407,408] :[408,409] num[410,411] }[412,413] }[414,415] )[415,416] ,[416,417] name[419,425] ([425,426] {[426,427] name[428,429] :[429,430] {[431,432] name[433,434] :[434,435] string[436,438|437,437]="" }[439,440] }[441,442] )[442,443] ,[443,444] name[446,452] ([452,453] string[453,456|454,455]="x" )[456,457] ,[457,458] name[460,467] .[467,468] name[468,473] )[474,475] ;[475,476] end=477
```

## parses: tree

```
Program[0,477] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,16] name="enabled"
    params[0]: Identifier[17,24] name="options"
    params[1]: Identifier[26,31] name="value"
    body: BlockStatement[33,87]
      body: ReturnStatement[36,85]
        argument: ConditionalExpression[43,84]
          test: MemberExpression[43,58]
            object: Identifier[43,50] name="options"
            property: Identifier[51,58] name="enabled"
          consequent: Identifier[61,66] name="value"
          alternate: MemberExpression[69,84]
            object: Identifier[69,76] name="options"
            property: Identifier[77,84] name="enabled"
  body[1]: FunctionDeclaration[88,169]
    id: Identifier[97,103] name="nested"
    params: Identifier[104,111] name="options"
    body: BlockStatement[113,169]
      body: ReturnStatement[116,167]
        argument: ConditionalExpression[123,166]
          test: MemberExpression[123,134]
            object: MemberExpression[123,132]
              object: Identifier[123,130] name="options"
              property: Identifier[131,132] name="a"
            property: Identifier[133,134] name="b"
          consequent: BinaryExpression[137,152] operator="+"
            left: MemberExpression[137,148]
              object: MemberExpression[137,146]
                object: Identifier[137,144] name="options"
                property: Identifier[145,146] name="a"
              property: Identifier[147,148] name="b"
            right: Literal[151,152] value=1 raw="1"
          alternate: MemberExpression[155,166]
            object: MemberExpression[155,164]
              object: Identifier[155,162] name="options"
              property: Identifier[163,164] name="a"
            property: Identifier[165,166] name="b"
  body[2]: VariableDeclaration[170,239] kind="var"
    declarations: VariableDeclarator[174,238]
      id: Identifier[174,181] name="counter"
      init: ObjectExpression[184,238]
        properties[0]: Property[187,195] kind="init"
          key: Identifier[187,192] name="count"
          value: Literal[194,195] value=0 raw="0"
        properties[1]: Property[198,236] kind="get"
          key: Identifier[202,206] name="next"
          value: FunctionExpression[206,236]
            body: BlockStatement[209,236]
              body: ReturnStatement[213,233]
                argument: UpdateExpression[220,232] prefix operator="++"
                  argument: MemberExpression[222,232]
                    object: ThisExpression[222,226]
                    property: Identifier[227,232] name="count"
  body[3]: FunctionDeclaration[240,311]
    id: Identifier[249,255] name="getter"
    params: Identifier[256,261] name="value"
    body: BlockStatement[263,311]
      body: ReturnStatement[266,309]
        argument: ConditionalExpression[273,308]
          test: MemberExpression[273,285]
            object: Identifier[273,280] name="counter"
            property: Identifier[281,285] name="next"
          consequent: Identifier[288,293] name="value"
          alternate: MemberExpression[296,308]
            object: Identifier[296,303] name="counter"
            property: Identifier[304,308] name="next"
  body[4]: ExpressionStatement[312,476]
    expression: CallExpression[312,475]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments[0]: CallExpression[326,358]
        callee: Identifier[326,333] name="enabled"
        arguments[0]: ObjectExpression[334,351]
          properties: Property[336,349] kind="init"
            key: Identifier[336,343] name="enabled"
            value: Literal[345,349] value=true raw="true"
        arguments[1]: Literal[353,357] value="on" raw="\"on\""
      arguments[1]: CallExpression[361,390]
        callee: Identifier[361,368] name="enabled"
        arguments[0]: ObjectExpression[369,383]
          properties: Property[371,381] kind="init"
            key: Identifier[371,378] name="enabled"
            value: Literal[380,381] value=0 raw="0"
        arguments[1]: Literal[385,389] value="on" raw="\"on\""
      arguments[2]: CallExpression[393,416]
        callee: Identifier[393,399] name="nested"
        arguments: ObjectExpression[400,415]
          properties: Property[402,413] kind="init"
            key: Identifier[402,403] name="a"
            value: ObjectExpression[405,413]
              properties: Property[407,411] kind="init"
                key: Identifier[407,408] name="b"
                value: Literal[410,411] value=2 raw="2"
      arguments[3]: CallExpression[419,443]
        callee: Identifier[419,425] name="nested"
        arguments: ObjectExpression[426,442]
          properties: Property[428,440] kind="init"
            key: Identifier[428,429] name="a"
            value: ObjectExpression[431,440]
              properties: Property[433,438] kind="init"
                key: Identifier[433,434] name="b"
                value: Literal[436,438] raw="\"\""
      arguments[4]: CallExpression[446,457]
        callee: Identifier[446,452] name="getter"
        arguments: Literal[453,456] value="x" raw="\"x\""
      arguments[5]: MemberExpression[460,473]
        object: Identifier[460,467] name="counter"
        property: Identifier[468,473] name="count"
```

## prints {"mode":"beautify"}: code

```
function enabled(options, value) {
  return options.enabled ? value : options.enabled;
}
function nested(options) {
  return options.a.b ? options.a.b + 1 : options.a.b;
}
var counter =
  {
    count: 0,
    get next() {
      return ++this.count;
    }
  };
function getter(value) {
  return counter.next ? value : counter.next;
}
console.log(
  enabled({ enabled: true }, "on"),
  enabled({ enabled: 0 }, "on"),
  nested({ a: { b: 2 } }),
  nested({ a: { b: "" } }),
  getter("x"),
  counter.count
);
```

## prints {"mode":"minify"}: code

```
function enabled(options,value){return options.enabled?value:options.enabled}function nested(options){return options.a.b?options.a.b+1:options.a.b}var counter={count:0,get next(){return++this.count}};function getter(value){return counter.next?value:counter.next}console.log(enabled({enabled:true},"on"),enabled({enabled:0},"on"),nested({a:{b:2}}),nested({a:{b:""}}),getter("x"),counter.count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function enabled(options,value){return options.enabled&&value}function nested(options){return options.a.b&&options.a.b+1}var counter={count:0,get next(){return++this.count}};function getter(value){return counter.next?value:counter.next}console.log(enabled({enabled:!0},"on"),enabled({enabled:0},"on"),nested({a:{b:2}}),nested({a:{b:""}}),getter("x"),counter.count);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function enabled(e,n){return e.enabled&&n}function nested(e){return e.a.b&&e.a.b+1}var counter={count:0,get next(){return++this.count}};function getter(e){return counter.next?e:counter.next}console.log(enabled({enabled:!0},"on"),enabled({enabled:0},"on"),nested({a:{b:2}}),nested({a:{b:""}}),getter("x"),counter.count);
```

## prints {"mode":"copy"}: code

```
function enabled(options, value) {
	return options.enabled ? value : options.enabled;
}
function nested(options) {
	return options.a.b ? options.a.b + 1 : options.a.b;
}
var counter = {
	count: 0,
	get next() {
		return ++this.count;
	}
};
function getter(value) {
	return counter.next ? value : counter.next;
}
console.log(
	enabled({ enabled: true }, "on"),
	enabled({ enabled: 0 }, "on"),
	nested({ a: { b: 2 } }),
	nested({ a: { b: "" } }),
	getter("x"),
	counter.count
);

```
