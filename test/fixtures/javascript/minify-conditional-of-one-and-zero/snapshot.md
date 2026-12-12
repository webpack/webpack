## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,30] ,[30,31] name[32,33] ,[33,34] name[35,36] )[36,37] {[38,39] name[41,44] .[44,45] name[45,49] ([49,50] name[50,51] ?[52,53] num[54,55] :[56,57] num[58,59] ,[59,60] name[61,62] ?[63,64] num[65,66] :[67,68] num[69,70] ,[70,71] name[72,73] ==/!=/===/!==[74,76] name[77,78] ?[79,80] num[81,82] :[83,84] num[85,86] ,[86,87] name[88,89] .[89,90] name[90,91] ([91,92] name[92,93] )[93,94] ?[95,96] num[97,98] :[99,100] num[101,102] )[102,103] ;[103,104] name[106,109] .[109,110] name[110,114] ([114,115] name[115,116] ||[117,119] name[120,121] ?[122,123] num[124,125] :[126,127] num[128,129] ,[129,130] name[131,132] ==/!=/===/!==[133,135] name[136,137] ?[138,139] num[140,141] :[142,143] num[144,145] ,[145,146] ([147,148] name[148,149] ?[150,151] num[152,153] :[154,155] num[156,157] )[157,158] .[158,159] name[159,166] ([166,167] num[167,168] )[168,169] )[169,170] ;[170,171] }[172,173] var[174,177] name[178,179] =[180,181] {[182,183] name[185,186] :[186,187] function[188,196] ([197,198] name[198,203] )[203,204] {[205,206] return[209,215] name[216,221] </>/<=/>=[222,223] num[224,225] ;[225,226] }[228,229] }[230,231] ;[231,232] name[233,238] ([238,239] num[239,240] ,[240,241] num[242,243] ,[243,244] name[245,246] )[246,247] ;[247,248] name[249,254] ([254,255] num[255,256] ,[256,257] num[258,259] ,[259,260] name[261,262] )[262,263] ;[263,264] name[265,272] .[272,273] name[273,276] ([276,277] name[277,280] .[280,281] name[281,285] ([285,286] )[286,287] )[287,288] ;[288,289] end=290
```

## parses: tree

```
Program[0,290] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,173]
    id: Identifier[23,28] name="count"
    params[0]: Identifier[29,30] name="a"
    params[1]: Identifier[32,33] name="b"
    params[2]: Identifier[35,36] name="o"
    body: BlockStatement[38,173]
      body[0]: ExpressionStatement[41,104]
        expression: CallExpression[41,103]
          callee: MemberExpression[41,49]
            object: Identifier[41,44] name="log"
            property: Identifier[45,49] name="push"
          arguments[0]: ConditionalExpression[50,59]
            test: Identifier[50,51] name="a"
            consequent: Literal[54,55] value=1 raw="1"
            alternate: Literal[58,59] value=0 raw="0"
          arguments[1]: ConditionalExpression[61,70]
            test: Identifier[61,62] name="a"
            consequent: Literal[65,66] value=0 raw="0"
            alternate: Literal[69,70] value=1 raw="1"
          arguments[2]: ConditionalExpression[72,86]
            test: BinaryExpression[72,78] operator="=="
              left: Identifier[72,73] name="a"
              right: Identifier[77,78] name="b"
            consequent: Literal[81,82] value=1 raw="1"
            alternate: Literal[85,86] value=0 raw="0"
          arguments[3]: ConditionalExpression[88,102]
            test: CallExpression[88,94]
              callee: MemberExpression[88,91]
                object: Identifier[88,89] name="o"
                property: Identifier[90,91] name="p"
              arguments: Identifier[92,93] name="a"
            consequent: Literal[97,98] value=1 raw="1"
            alternate: Literal[101,102] value=0 raw="0"
      body[1]: ExpressionStatement[106,171]
        expression: CallExpression[106,170]
          callee: MemberExpression[106,114]
            object: Identifier[106,109] name="log"
            property: Identifier[110,114] name="push"
          arguments[0]: ConditionalExpression[115,129]
            test: LogicalExpression[115,121] operator="||"
              left: Identifier[115,116] name="a"
              right: Identifier[120,121] name="b"
            consequent: Literal[124,125] value=1 raw="1"
            alternate: Literal[128,129] value=0 raw="0"
          arguments[1]: ConditionalExpression[131,145]
            test: BinaryExpression[131,137] operator="=="
              left: Identifier[131,132] name="a"
              right: Identifier[136,137] name="b"
            consequent: Literal[140,141] value=0 raw="0"
            alternate: Literal[144,145] value=1 raw="1"
          arguments[2]: CallExpression[147,169]
            callee: MemberExpression[147,166]
              object: ConditionalExpression[148,157]
                test: Identifier[148,149] name="a"
                consequent: Literal[152,153] value=1 raw="1"
                alternate: Literal[156,157] value=0 raw="0"
              property: Identifier[159,166] name="toFixed"
            arguments: Literal[167,168] value=1 raw="1"
  body[2]: VariableDeclaration[174,232] kind="var"
    declarations: VariableDeclarator[178,231]
      id: Identifier[178,179] name="o"
      init: ObjectExpression[182,231]
        properties: Property[185,229] kind="init"
          key: Identifier[185,186] name="p"
          value: FunctionExpression[188,229]
            params: Identifier[198,203] name="value"
            body: BlockStatement[205,229]
              body: ReturnStatement[209,226]
                argument: BinaryExpression[216,225] operator=">"
                  left: Identifier[216,221] name="value"
                  right: Literal[224,225] value=1 raw="1"
  body[3]: ExpressionStatement[233,248]
    expression: CallExpression[233,247]
      callee: Identifier[233,238] name="count"
      arguments[0]: Literal[239,240] value=0 raw="0"
      arguments[1]: Literal[242,243] value=0 raw="0"
      arguments[2]: Identifier[245,246] name="o"
  body[4]: ExpressionStatement[249,264]
    expression: CallExpression[249,263]
      callee: Identifier[249,254] name="count"
      arguments[0]: Literal[255,256] value=2 raw="2"
      arguments[1]: Literal[258,259] value=1 raw="1"
      arguments[2]: Identifier[261,262] name="o"
  body[5]: ExpressionStatement[265,289]
    expression: CallExpression[265,288]
      callee: MemberExpression[265,276]
        object: Identifier[265,272] name="console"
        property: Identifier[273,276] name="log"
      arguments: CallExpression[277,287]
        callee: MemberExpression[277,285]
          object: Identifier[277,280] name="log"
          property: Identifier[281,285] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function count(a, b, o) {
  log.push(a ? 1 : 0, a ? 0 : 1, a == b ? 1 : 0, o.p(a) ? 1 : 0);
  log.push(a || b ? 1 : 0, a == b ? 0 : 1, (a ? 1 : 0).toFixed(1));
}
var o =
  {
    p: function(value) {
      return value > 1;
    }
  };
count(0, 0, o);
count(2, 1, o);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function count(a,b,o){log.push(a?1:0,a?0:1,a==b?1:0,o.p(a)?1:0);log.push(a||b?1:0,a==b?0:1,(a?1:0).toFixed(1))}var o={p:function(value){return value>1}};count(0,0,o);count(2,1,o);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function count(a,b,o){log.push(+!!a,+!a,+(a==b),+!!o.p(a)),log.push(a||b?1:0,a==b?0:1,(a?1:0).toFixed(1))}var o={p:function(value){return value>1}};count(0,0,o),count(2,1,o),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function count(a,b,o){log.push(+!!a,+!a,+(a==b),+!!o.p(a)),log.push(a||b?1:0,a==b?0:1,(a?1:0).toFixed(1))}var o={p:function(value){return value>1}};count(0,0,o),count(2,1,o),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function count(a, b, o) {
	log.push(a ? 1 : 0, a ? 0 : 1, a == b ? 1 : 0, o.p(a) ? 1 : 0);
	log.push(a || b ? 1 : 0, a == b ? 0 : 1, (a ? 1 : 0).toFixed(1));
}
var o = {
	p: function (value) {
		return value > 1;
	}
};
count(0, 0, o);
count(2, 1, o);
console.log(log.join());

```
