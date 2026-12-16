## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] num[20,22] ;[22,23] ([24,25] function[25,33] ([34,35] name[35,43] )[43,44] {[45,46] for[48,51] ([52,53] name[53,63] .[63,64] name[64,67] in[68,70] string[71,74|72,73]="x" )[74,75] {[76,77] name[80,88] .[88,89] name[89,94] ;[94,95] name[98,105] .[105,106] name[106,109] ([109,110] name[110,120] .[120,121] name[121,124] )[124,125] ;[125,126] }[128,129] }[130,131] )[131,132] ([132,133] ++/--[133,135] name[135,145] .[145,146] name[146,152] )[152,153] ;[153,154] name[155,162] .[162,163] name[163,166] ([166,167] name[167,177] .[177,178] name[178,184] )[184,185] ;[185,186] name[188,198] .[198,199] name[199,214] =[215,216] function[217,225] ([226,227] name[227,235] )[235,236] {[237,238] try[240,243] {[244,245] name[248,256] .[256,257] name[257,262] ;[262,263] }[265,266] catch[267,272] ([273,274] name[274,279] )[279,280] {[281,282] name[285,292] .[292,293] name[293,296] ([296,297] name[297,302] .[302,303] name[303,307] )[307,308] ;[308,309] }[311,312] }[313,314] ;[314,315] name[316,326] .[326,327] name[327,342] ([342,343] null[343,347] )[347,348] ;[348,349] name[350,360] .[360,361] name[361,376] ([376,377] {[377,378] name[380,383] name[384,389] ([389,390] )[390,391] {[392,393] name[396,403] .[403,404] name[404,407] ([407,408] string[408,416|409,415]="getter" )[416,417] ;[417,418] }[420,421] }[422,423] )[423,424] ;[424,425] end=426
```

## parses: tree

```
Program[0,426] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="number"
      right: Literal[20,22] value=10 raw="10"
  body[1]: ExpressionStatement[24,154]
    expression: CallExpression[24,153]
      callee: FunctionExpression[25,131]
        params: Identifier[35,43] name="argument"
        body: BlockStatement[45,131]
          body: ForInStatement[48,129]
            left: MemberExpression[53,67]
              object: Identifier[53,63] name="globalThis"
              property: Identifier[64,67] name="key"
            right: Literal[71,74] value="x" raw="\"x\""
            body: BlockStatement[76,129]
              body[0]: ExpressionStatement[80,95]
                expression: MemberExpression[80,94]
                  object: Identifier[80,88] name="argument"
                  property: Identifier[89,94] name="value"
              body[1]: ExpressionStatement[98,126]
                expression: CallExpression[98,125]
                  callee: MemberExpression[98,109]
                    object: Identifier[98,105] name="console"
                    property: Identifier[106,109] name="log"
                  arguments: MemberExpression[110,124]
                    object: Identifier[110,120] name="globalThis"
                    property: Identifier[121,124] name="key"
      arguments: UpdateExpression[133,152] prefix operator="--"
        argument: MemberExpression[135,152]
          object: Identifier[135,145] name="globalThis"
          property: Identifier[146,152] name="number"
  body[2]: ExpressionStatement[155,186]
    expression: CallExpression[155,185]
      callee: MemberExpression[155,166]
        object: Identifier[155,162] name="console"
        property: Identifier[163,166] name="log"
      arguments: MemberExpression[167,184]
        object: Identifier[167,177] name="globalThis"
        property: Identifier[178,184] name="number"
  body[3]: ExpressionStatement[188,315]
    expression: AssignmentExpression[188,314] operator="="
      left: MemberExpression[188,214]
        object: Identifier[188,198] name="globalThis"
        property: Identifier[199,214] name="logPropertyRead"
      right: FunctionExpression[217,314]
        params: Identifier[227,235] name="argument"
        body: BlockStatement[237,314]
          body: TryStatement[240,312]
            block: BlockStatement[244,266]
              body: ExpressionStatement[248,263]
                expression: MemberExpression[248,262]
                  object: Identifier[248,256] name="argument"
                  property: Identifier[257,262] name="value"
            handler: CatchClause[267,312]
              param: Identifier[274,279] name="error"
              body: BlockStatement[281,312]
                body: ExpressionStatement[285,309]
                  expression: CallExpression[285,308]
                    callee: MemberExpression[285,296]
                      object: Identifier[285,292] name="console"
                      property: Identifier[293,296] name="log"
                    arguments: MemberExpression[297,307]
                      object: Identifier[297,302] name="error"
                      property: Identifier[303,307] name="name"
  body[4]: ExpressionStatement[316,349]
    expression: CallExpression[316,348]
      callee: MemberExpression[316,342]
        object: Identifier[316,326] name="globalThis"
        property: Identifier[327,342] name="logPropertyRead"
      arguments: Literal[343,347] raw="null"
  body[5]: ExpressionStatement[350,425]
    expression: CallExpression[350,424]
      callee: MemberExpression[350,376]
        object: Identifier[350,360] name="globalThis"
        property: Identifier[361,376] name="logPropertyRead"
      arguments: ObjectExpression[377,423]
        properties: Property[380,421] kind="get"
          key: Identifier[384,389] name="value"
          value: FunctionExpression[389,421]
            body: BlockStatement[392,421]
              body: ExpressionStatement[396,418]
                expression: CallExpression[396,417]
                  callee: MemberExpression[396,407]
                    object: Identifier[396,403] name="console"
                    property: Identifier[404,407] name="log"
                  arguments: Literal[408,416] value="getter" raw="\"getter\""
```

## prints {"mode":"beautify"}: code

```
globalThis.number = 10;
(
  function(argument) {
    for (globalThis.key in "x") {
      argument.value;
      console.log(globalThis.key);
    }
  }
)(--globalThis.number);
console.log(globalThis.number);
globalThis.logPropertyRead =
  function(argument) {
    try {
      argument.value;
    } catch (error) {
      console.log(error.name);
    }
  };
globalThis.logPropertyRead(null);
globalThis.logPropertyRead(
  {
    get value() {
      console.log("getter");
    }
  }
);
```

## prints {"mode":"minify"}: code

```
globalThis.number=10;(function(argument){for(globalThis.key in"x"){argument.value;console.log(globalThis.key)}})(--globalThis.number);console.log(globalThis.number);globalThis.logPropertyRead=function(argument){try{argument.value}catch(error){console.log(error.name)}};globalThis.logPropertyRead(null);globalThis.logPropertyRead({get value(){console.log("getter")}});
```

## prints {"mode":"minify","compress":{"pure_getters":"strict","keep_fargs":false},"mangle":false}: code

```
globalThis.number=10,function(){for(globalThis.key in"x")console.log(globalThis.key)}(--globalThis.number),console.log(globalThis.number),globalThis.logPropertyRead=function(argument){try{argument.value}catch(error){console.log(error.name)}},globalThis.logPropertyRead(null),globalThis.logPropertyRead({get value(){console.log("getter")}});
```

## prints {"mode":"copy"}: code

```
globalThis.number = 10;
(function (argument) {
	for (globalThis.key in "x") {
		argument.value;
		console.log(globalThis.key);
	}
})(--globalThis.number);
console.log(globalThis.number);

globalThis.logPropertyRead = function (argument) {
	try {
		argument.value;
	} catch (error) {
		console.log(error.name);
	}
};
globalThis.logPropertyRead(null);
globalThis.logPropertyRead({
	get value() {
		console.log("getter");
	}
});

```
