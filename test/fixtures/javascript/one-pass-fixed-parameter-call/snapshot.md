## tokenizes: tokens

```
name[0,7] .[7,8] name[8,13] =[14,15] {[16,17] num[19,20] :[20,21] string[22,29|23,28]="first" ,[29,30] num[32,33] :[33,34] string[35,41|36,40]="last" ,[41,42] name[44,50] :[50,51] num[52,53] ,[53,54] name[56,58] :[58,59] function[60,68] ([69,70] name[70,76] ,[76,77] name[78,83] )[83,84] {[85,86] string[89,101|90,100]="use strict" ;[101,102] return[105,111] name[112,117] </>/<=/>=[118,120] num[121,122] ?[126,127] name[128,134] ([134,135] this[135,139] [[139,140] name[140,145] ][145,146] )[146,147] :[151,152] name[153,159] ([159,160] this[160,164] [[164,165] this[165,169] .[169,170] name[170,176] +/-[177,178] name[179,184] ][184,185] )[185,186] ;[186,187] }[189,190] }[191,192] ;[192,193] name[194,201] .[201,202] name[202,205] ([205,206] name[208,215] .[215,216] name[216,221] .[221,222] name[222,224] ([224,225] function[228,236] ([237,238] name[238,243] )[243,244] {[245,246] name[250,257] .[257,258] name[258,261] ([261,262] string[262,268|263,267]="call" ,[268,269] name[270,275] )[275,276] ;[276,277] return[281,287] name[288,293] ;[293,294] }[297,298] ,[298,299] {[302,303] name[307,314] :[314,315] function[316,324] ([325,326] )[326,327] {[328,329] name[334,341] .[341,342] name[342,345] ([345,346] string[346,355|347,354]="convert" )[355,356] ;[356,357] return[362,368] num[369,370] ;[370,371] }[375,376] }[379,380] )[382,383] )[384,385] ;[385,386] end=387
```

## parses: tree

```
Program[0,387] sourceType="module"
  body[0]: ExpressionStatement[0,193]
    expression: AssignmentExpression[0,192] operator="="
      left: MemberExpression[0,13]
        object: Identifier[0,7] name="console"
        property: Identifier[8,13] name="items"
      right: ObjectExpression[16,192]
        properties[0]: Property[19,29] kind="init"
          key: Literal[19,20] value=0 raw="0"
          value: Literal[22,29] value="first" raw="\"first\""
        properties[1]: Property[32,41] kind="init"
          key: Literal[32,33] value=1 raw="1"
          value: Literal[35,41] value="last" raw="\"last\""
        properties[2]: Property[44,53] kind="init"
          key: Identifier[44,50] name="length"
          value: Literal[52,53] value=2 raw="2"
        properties[3]: Property[56,190] kind="init"
          key: Identifier[56,58] name="eq"
          value: FunctionExpression[60,190]
            params[0]: Identifier[70,76] name="jqLite"
            params[1]: Identifier[78,83] name="index"
            body: BlockStatement[85,190]
              body[0]: ExpressionStatement[89,102] directive="use strict"
                expression: Literal[89,101] value="use strict" raw="\"use strict\""
              body[1]: ReturnStatement[105,187]
                argument: ConditionalExpression[112,186]
                  test: BinaryExpression[112,122] operator=">="
                    left: Identifier[112,117] name="index"
                    right: Literal[121,122] value=0 raw="0"
                  consequent: CallExpression[128,147]
                    callee: Identifier[128,134] name="jqLite"
                    arguments: MemberExpression[135,146] computed
                      object: ThisExpression[135,139]
                      property: Identifier[140,145] name="index"
                  alternate: CallExpression[153,186]
                    callee: Identifier[153,159] name="jqLite"
                    arguments: MemberExpression[160,185] computed
                      object: ThisExpression[160,164]
                      property: BinaryExpression[165,184] operator="+"
                        left: MemberExpression[165,176]
                          object: ThisExpression[165,169]
                          property: Identifier[170,176] name="length"
                        right: Identifier[179,184] name="index"
  body[1]: ExpressionStatement[194,386]
    expression: CallExpression[194,385]
      callee: MemberExpression[194,205]
        object: Identifier[194,201] name="console"
        property: Identifier[202,205] name="log"
      arguments: CallExpression[208,383]
        callee: MemberExpression[208,224]
          object: MemberExpression[208,221]
            object: Identifier[208,215] name="console"
            property: Identifier[216,221] name="items"
          property: Identifier[222,224] name="eq"
        arguments[0]: FunctionExpression[228,298]
          params: Identifier[238,243] name="value"
          body: BlockStatement[245,298]
            body[0]: ExpressionStatement[250,277]
              expression: CallExpression[250,276]
                callee: MemberExpression[250,261]
                  object: Identifier[250,257] name="console"
                  property: Identifier[258,261] name="log"
                arguments[0]: Literal[262,268] value="call" raw="\"call\""
                arguments[1]: Identifier[270,275] name="value"
            body[1]: ReturnStatement[281,294]
              argument: Identifier[288,293] name="value"
        arguments[1]: ObjectExpression[302,380]
          properties: Property[307,376] kind="init"
            key: Identifier[307,314] name="valueOf"
            value: FunctionExpression[316,376]
              body: BlockStatement[328,376]
                body[0]: ExpressionStatement[334,357]
                  expression: CallExpression[334,356]
                    callee: MemberExpression[334,345]
                      object: Identifier[334,341] name="console"
                      property: Identifier[342,345] name="log"
                    arguments: Literal[346,355] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[362,371]
                  argument: Literal[369,370] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
console.items =
  {
    0: "first",
    1: "last",
    length: 2,
    eq: function(jqLite, index) {
      "use strict";
      return index >= 0 ? jqLite(this[index]) : jqLite(
        this[this.length + index]
      );
    }
  };
console.log(
  console.items.eq(
    function(value) {
      console.log("call", value);
      return value;
    },
    {
      valueOf: function() {
        console.log("convert");
        return 0;
      }
    }
  )
);
```

## prints {"mode":"minify"}: code

```
console.items={0:"first",1:"last",length:2,eq:function(jqLite,index){"use strict";return index>=0?jqLite(this[index]):jqLite(this[this.length+index])}};console.log(console.items.eq(function(value){console.log("call",value);return value},{valueOf:function(){console.log("convert");return 0}}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.items={0:"first",1:"last",length:2,eq:function(jqLite,index){"use strict";return jqLite(index>=0?this[index]:this[this.length+index])}},console.log(console.items.eq(function(value){return console.log("call",value),value},{valueOf:function(){return console.log("convert"),0}}));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.items={0:"first",1:"last",length:2,eq:function(e,n){"use strict";return e(n>=0?this[n]:this[this.length+n])}},console.log(console.items.eq(function(e){return console.log("call",e),e},{valueOf:function(){return console.log("convert"),0}}));
```

## prints {"mode":"copy"}: code

```
console.items = {
	0: "first",
	1: "last",
	length: 2,
	eq: function (jqLite, index) {
		"use strict";
		return index >= 0
			? jqLite(this[index])
			: jqLite(this[this.length + index]);
	}
};
console.log(
	console.items.eq(
		function (value) {
			console.log("call", value);
			return value;
		},
		{
			valueOf: function () {
				console.log("convert");
				return 0;
			}
		}
	)
);

```
