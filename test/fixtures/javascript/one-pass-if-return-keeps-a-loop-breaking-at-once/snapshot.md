## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] [[14,15] true[15,19] ,[19,20] false[21,26] ][26,27] .[27,28] name[28,35] ([35,36] function[36,44] ([45,46] name[46,47] )[47,48] {[49,50] name[52,55] .[55,56] name[56,60] ([60,61] ([64,65] function[65,73] ([74,75] )[75,76] {[77,78] if[82,84] ([85,86] name[86,87] )[87,88] return[89,95] ;[95,96] for[100,103] ([104,105] name[105,108] name[109,110] =[111,112] num[113,114] ;[114,115] name[116,117] </>/<=/>=[118,119] num[120,121] ;[121,122] name[123,124] ++/--[124,126] )[126,127] break[128,133] ;[133,134] }[137,138] )[138,139] ([139,140] )[140,141] )[143,144] ;[144,145] }[146,147] )[147,148] ;[148,149] name[150,157] .[157,158] name[158,161] ([161,162] name[162,165] .[165,166] name[166,170] ([170,171] )[171,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ExpressionStatement[14,149]
    expression: CallExpression[14,148]
      callee: MemberExpression[14,35]
        object: ArrayExpression[14,27]
          elements[0]: Literal[15,19] value=true raw="true"
          elements[1]: Literal[21,26] value=false raw="false"
        property: Identifier[28,35] name="forEach"
      arguments: FunctionExpression[36,147]
        params: Identifier[46,47] name="a"
        body: BlockStatement[49,147]
          body: ExpressionStatement[52,145]
            expression: CallExpression[52,144]
              callee: MemberExpression[52,60]
                object: Identifier[52,55] name="log"
                property: Identifier[56,60] name="push"
              arguments: CallExpression[64,141]
                callee: FunctionExpression[65,138]
                  body: BlockStatement[77,138]
                    body[0]: IfStatement[82,96]
                      test: Identifier[86,87] name="a"
                      consequent: ReturnStatement[89,96]
                    body[1]: ForStatement[100,134]
                      init: VariableDeclaration[105,114] kind="let"
                        declarations: VariableDeclarator[109,114]
                          id: Identifier[109,110] name="i"
                          init: Literal[113,114] value=0 raw="0"
                      test: BinaryExpression[116,121] operator="<"
                        left: Identifier[116,117] name="i"
                        right: Literal[120,121] value=2 raw="2"
                      update: UpdateExpression[123,126] operator="++"
                        argument: Identifier[123,124] name="i"
                      body: BreakStatement[128,134]
  body[2]: ExpressionStatement[150,174]
    expression: CallExpression[150,173]
      callee: MemberExpression[150,161]
        object: Identifier[150,157] name="console"
        property: Identifier[158,161] name="log"
      arguments: CallExpression[162,172]
        callee: MemberExpression[162,170]
          object: Identifier[162,165] name="log"
          property: Identifier[166,170] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
[true, false].forEach(
  function(a) {
    log.push(
      function() {
        if (a) return;
        for (let i = 0; i < 2; i++) break;
      }()
    );
  }
);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];[true,false].forEach(function(a){log.push(function(){if(a)return;for(let i=0;i<2;i++)break}())});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];[!0,!1].forEach(function(a){log.push(function(){if(!a);}())}),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
var log=[];[!0,!1].forEach(function(o){log.push(function(){if(!o);}())}),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
[true, false].forEach(function (a) {
	log.push(
		(function () {
			if (a) return;
			for (let i = 0; i < 2; i++) break;
		})()
	);
});
console.log(log.join());

```
