## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,19] ,[19,20] name[21,27] )[27,28] {[29,30] if[32,34] ([35,36] name[36,42] )[42,43] {[44,45] if[48,50] ([51,52] name[52,56] )[56,57] if[61,63] ([64,65] name[65,70] .[70,71] name[71,78] ([78,79] name[79,83] )[83,84] )[84,85] name[86,92] =[93,94] name[95,99] ;[99,100] else[104,108] name[109,115] .[115,116] name[116,120] ([120,121] name[121,125] )[125,126] ;[126,127] return[130,136] name[137,143] ;[143,144] }[146,147] }[148,149] name[150,157] .[157,158] name[158,161] ([161,162] name[162,167] ([167,168] num[168,169] ,[169,170] [[171,172] num[172,173] ][173,174] )[174,175] ,[175,176] name[177,182] ([182,183] [[183,184] num[184,185] ][185,186] ,[186,187] [[188,189] num[189,190] ][190,191] )[191,192] ,[192,193] name[194,199] ([199,200] num[200,201] ,[201,202] [[203,204] num[204,205] ][205,206] )[206,207] ,[207,208] name[209,214] ([214,215] num[215,216] ,[216,217] null[218,222] )[222,223] )[223,224] ;[224,225] name[226,233] .[233,234] name[234,237] ([237,238] name[238,243] ([243,244] num[244,245] ,[245,246] [[247,248] num[248,249] ][249,250] )[250,251] )[251,252] ;[252,253] end=254
```

## parses: tree

```
Program[0,254] sourceType="module"
  body[0]: FunctionDeclaration[0,149]
    id: Identifier[9,14] name="queue"
    params[0]: Identifier[15,19] name="data"
    params[1]: Identifier[21,27] name="values"
    body: BlockStatement[29,149]
      body: IfStatement[32,147]
        test: Identifier[36,42] name="values"
        consequent: BlockStatement[44,147]
          body[0]: IfStatement[48,127]
            test: Identifier[52,56] name="data"
            consequent: IfStatement[61,127]
              test: CallExpression[65,84]
                callee: MemberExpression[65,78]
                  object: Identifier[65,70] name="Array"
                  property: Identifier[71,78] name="isArray"
                arguments: Identifier[79,83] name="data"
              consequent: ExpressionStatement[86,100]
                expression: AssignmentExpression[86,99] operator="="
                  left: Identifier[86,92] name="values"
                  right: Identifier[95,99] name="data"
              alternate: ExpressionStatement[109,127]
                expression: CallExpression[109,126]
                  callee: MemberExpression[109,120]
                    object: Identifier[109,115] name="values"
                    property: Identifier[116,120] name="push"
                  arguments: Identifier[121,125] name="data"
          body[1]: ReturnStatement[130,144]
            argument: Identifier[137,143] name="values"
  body[1]: ExpressionStatement[150,225]
    expression: CallExpression[150,224]
      callee: MemberExpression[150,161]
        object: Identifier[150,157] name="console"
        property: Identifier[158,161] name="log"
      arguments[0]: CallExpression[162,175]
        callee: Identifier[162,167] name="queue"
        arguments[0]: Literal[168,169] value=7 raw="7"
        arguments[1]: ArrayExpression[171,174]
          elements: Literal[172,173] value=1 raw="1"
      arguments[1]: CallExpression[177,192]
        callee: Identifier[177,182] name="queue"
        arguments[0]: ArrayExpression[183,186]
          elements: Literal[184,185] value=2 raw="2"
        arguments[1]: ArrayExpression[188,191]
          elements: Literal[189,190] value=1 raw="1"
      arguments[2]: CallExpression[194,207]
        callee: Identifier[194,199] name="queue"
        arguments[0]: Literal[200,201] value=0 raw="0"
        arguments[1]: ArrayExpression[203,206]
          elements: Literal[204,205] value=1 raw="1"
      arguments[3]: CallExpression[209,223]
        callee: Identifier[209,214] name="queue"
        arguments[0]: Literal[215,216] value=7 raw="7"
        arguments[1]: Literal[218,222] raw="null"
  body[2]: ExpressionStatement[226,253]
    expression: CallExpression[226,252]
      callee: MemberExpression[226,237]
        object: Identifier[226,233] name="console"
        property: Identifier[234,237] name="log"
      arguments: CallExpression[238,251]
        callee: Identifier[238,243] name="queue"
        arguments[0]: Literal[244,245] value=8 raw="8"
        arguments[1]: ArrayExpression[247,250]
          elements: Literal[248,249] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function queue(data, values) {
  if (values) {
    if (data) if (Array.isArray(data)) values = data; else values.push(data);
    return values;
  }
}
console.log(queue(7, [1]), queue([2], [1]), queue(0, [1]), queue(7, null));
console.log(queue(8, [3]));
```

## prints {"mode":"minify"}: code

```
function queue(data,values){if(values){if(data)if(Array.isArray(data))values=data;else values.push(data);return values}}console.log(queue(7,[1]),queue([2],[1]),queue(0,[1]),queue(7,null));console.log(queue(8,[3]));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function queue(data,values){if(values){if(data)Array.isArray(data)?values=data:values.push(data);return values}}console.log(queue(7,[1]),queue([2],[1]),queue(0,[1]),queue(7,null)),console.log(queue(8,[3]));
```

## prints {"mode":"copy"}: code

```
function queue(data, values) {
	if (values) {
		if (data)
			if (Array.isArray(data)) values = data;
			else values.push(data);
		return values;
	}
}
console.log(queue(7, [1]), queue([2], [1]), queue(0, [1]), queue(7, null));
console.log(queue(8, [3]));

```
