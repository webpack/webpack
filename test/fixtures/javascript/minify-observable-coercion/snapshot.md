## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] function[20,28] name[29,33] ([33,34] )[34,35] {[36,37] name[39,45] .[45,46] name[46,50] ([50,51] string[51,57|52,56]="left" )[57,58] ;[58,59] return[61,67] {[68,69] name[72,79] ([79,80] )[80,81] {[82,83] name[87,93] .[93,94] name[94,98] ([98,99] string[99,113|100,112]="left:valueOf" )[113,114] ;[114,115] return[119,125] num[126,127] ;[127,128] }[131,132] }[134,135] ;[135,136] }[137,138] const[140,145] name[146,151] =[152,153] {[154,155] name[157,164] ([164,165] )[165,166] {[167,168] name[171,177] .[177,178] name[178,182] ([182,183] string[183,198|184,197]="right:valueOf" )[198,199] ;[199,200] return[203,209] num[210,211] ;[211,212] }[214,215] }[216,217] ;[217,218] function[220,228] name[229,236] ([236,237] )[237,238] {[239,240] name[242,248] .[248,249] name[249,253] ([253,254] string[254,263|255,262]="makeKey" )[263,264] ;[264,265] return[267,273] {[274,275] [[278,279] name[279,285] .[285,286] name[286,297] ][297,298] ([298,299] )[299,300] {[301,302] name[306,312] .[312,313] name[313,317] ([317,318] string[318,335|319,334]="key:toPrimitive" )[335,336] ;[336,337] return[341,347] string[348,355|349,354]="field" ;[355,356] }[359,360] }[362,363] ;[363,364] }[365,366] name[368,372] ([372,373] )[373,374] </>/<=/>=[375,377] name[378,383] ;[383,384] ([385,386] class[386,391] {[392,393] name[395,401] [[402,403] name[403,410] ([410,411] )[411,412] ][412,413] =[414,415] num[416,417] ;[417,418] }[419,420] )[420,421] ;[421,422] name[423,430] .[430,431] name[431,434] ([434,435] name[435,441] .[441,442] name[442,446] ([446,447] string[447,450|448,449]="," )[450,451] )[451,452] ;[452,453] end=454
```

## parses: tree

```
Program[0,454] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: FunctionDeclaration[20,138]
    id: Identifier[29,33] name="left"
    body: BlockStatement[36,138]
      body[0]: ExpressionStatement[39,59]
        expression: CallExpression[39,58]
          callee: MemberExpression[39,50]
            object: Identifier[39,45] name="events"
            property: Identifier[46,50] name="push"
          arguments: Literal[51,57] value="left" raw="\"left\""
      body[1]: ReturnStatement[61,136]
        argument: ObjectExpression[68,135]
          properties: Property[72,132] method kind="init"
            key: Identifier[72,79] name="valueOf"
            value: FunctionExpression[79,132]
              body: BlockStatement[82,132]
                body[0]: ExpressionStatement[87,115]
                  expression: CallExpression[87,114]
                    callee: MemberExpression[87,98]
                      object: Identifier[87,93] name="events"
                      property: Identifier[94,98] name="push"
                    arguments: Literal[99,113] value="left:valueOf" raw="\"left:valueOf\""
                body[1]: ReturnStatement[119,128]
                  argument: Literal[126,127] value=1 raw="1"
  body[2]: VariableDeclaration[140,218] kind="const"
    declarations: VariableDeclarator[146,217]
      id: Identifier[146,151] name="right"
      init: ObjectExpression[154,217]
        properties: Property[157,215] method kind="init"
          key: Identifier[157,164] name="valueOf"
          value: FunctionExpression[164,215]
            body: BlockStatement[167,215]
              body[0]: ExpressionStatement[171,200]
                expression: CallExpression[171,199]
                  callee: MemberExpression[171,182]
                    object: Identifier[171,177] name="events"
                    property: Identifier[178,182] name="push"
                  arguments: Literal[183,198] value="right:valueOf" raw="\"right:valueOf\""
              body[1]: ReturnStatement[203,212]
                argument: Literal[210,211] value=2 raw="2"
  body[3]: FunctionDeclaration[220,366]
    id: Identifier[229,236] name="makeKey"
    body: BlockStatement[239,366]
      body[0]: ExpressionStatement[242,265]
        expression: CallExpression[242,264]
          callee: MemberExpression[242,253]
            object: Identifier[242,248] name="events"
            property: Identifier[249,253] name="push"
          arguments: Literal[254,263] value="makeKey" raw="\"makeKey\""
      body[1]: ReturnStatement[267,364]
        argument: ObjectExpression[274,363]
          properties: Property[278,360] computed method kind="init"
            key: MemberExpression[279,297]
              object: Identifier[279,285] name="Symbol"
              property: Identifier[286,297] name="toPrimitive"
            value: FunctionExpression[298,360]
              body: BlockStatement[301,360]
                body[0]: ExpressionStatement[306,337]
                  expression: CallExpression[306,336]
                    callee: MemberExpression[306,317]
                      object: Identifier[306,312] name="events"
                      property: Identifier[313,317] name="push"
                    arguments: Literal[318,335] value="key:toPrimitive" raw="\"key:toPrimitive\""
                body[1]: ReturnStatement[341,356]
                  argument: Literal[348,355] value="field" raw="\"field\""
  body[4]: ExpressionStatement[368,384]
    expression: BinaryExpression[368,383] operator="<="
      left: CallExpression[368,374]
        callee: Identifier[368,372] name="left"
      right: Identifier[378,383] name="right"
  body[5]: ExpressionStatement[385,422]
    expression: ClassExpression[386,420]
      body: ClassBody[392,420]
        body: PropertyDefinition[395,418] computed static
          key: CallExpression[403,412]
            callee: Identifier[403,410] name="makeKey"
          value: Literal[416,417] value=2 raw="2"
  body[6]: ExpressionStatement[423,453]
    expression: CallExpression[423,452]
      callee: MemberExpression[423,434]
        object: Identifier[423,430] name="console"
        property: Identifier[431,434] name="log"
      arguments: CallExpression[435,451]
        callee: MemberExpression[435,446]
          object: Identifier[435,441] name="events"
          property: Identifier[442,446] name="join"
        arguments: Literal[447,450] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const events = [];

function left() {
  events.push("left");
  return {
    valueOf() {
      events.push("left:valueOf");
      return 1;
    },
  };
}

const right = {
  valueOf() {
    events.push("right:valueOf");
    return 2;
  },
};

function makeKey() {
  events.push("makeKey");
  return {
    [Symbol.toPrimitive]() {
      events.push("key:toPrimitive");
      return "field";
    },
  };
}

left() <= right;
(
  class {
    static [makeKey()]=2;
  }
);
console.log(events.join(","));
```

## prints {"mode":"minify"}: code

```
const events=[];function left(){events.push("left");return{valueOf(){events.push("left:valueOf");return 1}}}const right={valueOf(){events.push("right:valueOf");return 2}};function makeKey(){events.push("makeKey");return{[Symbol.toPrimitive](){events.push("key:toPrimitive");return"field"}}}left()<=right;(class{static[makeKey()]=2});console.log(events.join(","));
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
const events=[];function left(){return events.push("left"),{valueOf:()=>(events.push("left:valueOf"),1)}}const right={valueOf:()=>(events.push("right:valueOf"),2)};function makeKey(){return events.push("makeKey"),{[Symbol.toPrimitive]:()=>(events.push("key:toPrimitive"),"field")}}left()<right,class{static[makeKey()]=2},console.log(events.join(","));
```

## prints {"mode":"minify","compress":{"passes":2,"pure_conversions":false},"mangle":true}: code

```
const events=[];function left(){return events.push("left"),{valueOf:()=>(events.push("left:valueOf"),1)}}const right={valueOf:()=>(events.push("right:valueOf"),2)};function makeKey(){return events.push("makeKey"),{[Symbol.toPrimitive]:()=>(events.push("key:toPrimitive"),"field")}}left()<right,class{static[makeKey()]=2},console.log(events.join(","));
```

## prints {"mode":"copy"}: code

```
const events = [];

function left() {
	events.push("left");
	return {
		valueOf() {
			events.push("left:valueOf");
			return 1;
		}
	};
}

const right = {
	valueOf() {
		events.push("right:valueOf");
		return 2;
	}
};

function makeKey() {
	events.push("makeKey");
	return {
		[Symbol.toPrimitive]() {
			events.push("key:toPrimitive");
			return "field";
		}
	};
}

left() <= right;
(class {
	static [makeKey()] = 2;
});
console.log(events.join(","));

```
