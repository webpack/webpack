## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,9] name[10,16] =[16,17] [[17,18] ][18,19] ,[19,20] name[20,24] ;[24,25] function[25,33] name[34,42] ([42,43] )[43,44] {[44,45] name[45,51] .[51,52] name[52,56] ([56,57] string[57,67|58,66]="argument" )[67,68] ;[68,69] if[69,71] ([71,72] name[72,76] ==/!=/===/!==[76,79] num[79,80] )[80,81] throw[81,86] name[87,92] ([92,93] string[93,109|94,108]="argument throw" )[109,110] ;[110,111] return[111,117] name[118,122] }[122,123] class[123,128] name[129,133] {[133,134] name[134,145] ([145,146] name[146,151] )[151,152] {[152,153] name[153,159] .[159,160] name[160,164] ([164,165] string[165,173|166,172]="super:" +/-[173,174] name[174,179] )[179,180] ;[180,181] throw[181,186] name[187,192] ([192,193] string[193,206|194,205]="super throw" )[206,207] }[207,208] }[208,209] function[209,217] name[218,222] ([222,223] )[223,224] {[224,225] name[225,231] .[231,232] name[232,236] ([236,237] string[237,247|238,246]="bad test" )[247,248] ;[248,249] return[249,255] true[256,260] }[260,261] class[261,266] name[267,272] extends[273,280] name[281,285] {[285,286] name[286,297] ([297,298] )[298,299] {[299,300] ([300,301] ([301,302] )[302,303] =>[303,305] {[305,306] super[306,311] ([311,312] name[312,320] ([320,321] )[321,322] )[322,323] ;[323,324] name[324,328] ([328,329] )[329,330] ?[330,331] this[331,335] .[335,336] name[336,337] =[337,338] num[338,339] :[339,340] this[340,344] .[344,345] name[345,346] =[346,347] num[347,348] }[348,349] )[349,350] ([350,351] )[351,352] }[352,353] }[353,354] for[354,357] ([357,358] name[358,362] =[362,363] num[363,364] ;[364,365] name[365,369] </>/<=/>=[369,370] num[370,371] ;[371,372] name[372,376] ++/--[376,378] )[378,379] try[379,382] {[382,383] new[383,386] name[387,392] }[392,393] catch[393,398] ([398,399] name[399,404] )[404,405] {[405,406] name[406,412] .[412,413] name[413,417] ([417,418] name[418,423] .[423,424] name[424,431] )[431,432] }[432,433] name[433,440] .[440,441] name[441,444] ([444,445] name[445,451] .[451,452] name[452,456] ([456,457] string[457,460|458,459]="," )[460,461] )[461,462] }[462,463] )[463,464] ([464,465] )[465,466] ;[466,467] end=468
```

## parses: tree

```
Program[0,468] sourceType="module"
  body: ExpressionStatement[0,467]
    expression: CallExpression[0,466]
      callee: ArrowFunctionExpression[1,463]
        body: BlockStatement[5,463]
          body[0]: VariableDeclaration[6,25] kind="let"
            declarations[0]: VariableDeclarator[10,19]
              id: Identifier[10,16] name="events"
              init: ArrayExpression[17,19]
            declarations[1]: VariableDeclarator[20,24]
              id: Identifier[20,24] name="mode"
          body[1]: FunctionDeclaration[25,123]
            id: Identifier[34,42] name="argument"
            body: BlockStatement[44,123]
              body[0]: ExpressionStatement[45,69]
                expression: CallExpression[45,68]
                  callee: MemberExpression[45,56]
                    object: Identifier[45,51] name="events"
                    property: Identifier[52,56] name="push"
                  arguments: Literal[57,67] value="argument" raw="\"argument\""
              body[1]: IfStatement[69,111]
                test: BinaryExpression[72,80] operator="==="
                  left: Identifier[72,76] name="mode"
                  right: Literal[79,80] value=1 raw="1"
                consequent: ThrowStatement[81,111]
                  argument: CallExpression[87,110]
                    callee: Identifier[87,92] name="Error"
                    arguments: Literal[93,109] value="argument throw" raw="\"argument throw\""
              body[2]: ReturnStatement[111,122]
                argument: Identifier[118,122] name="mode"
          body[2]: ClassDeclaration[123,209]
            id: Identifier[129,133] name="Base"
            body: ClassBody[133,209]
              body: MethodDefinition[134,208] kind="constructor"
                key: Identifier[134,145] name="constructor"
                value: FunctionExpression[145,208]
                  params: Identifier[146,151] name="value"
                  body: BlockStatement[152,208]
                    body[0]: ExpressionStatement[153,181]
                      expression: CallExpression[153,180]
                        callee: MemberExpression[153,164]
                          object: Identifier[153,159] name="events"
                          property: Identifier[160,164] name="push"
                        arguments: BinaryExpression[165,179] operator="+"
                          left: Literal[165,173] value="super:" raw="\"super:\""
                          right: Identifier[174,179] name="value"
                    body[1]: ThrowStatement[181,207]
                      argument: CallExpression[187,207]
                        callee: Identifier[187,192] name="Error"
                        arguments: Literal[193,206] value="super throw" raw="\"super throw\""
          body[3]: FunctionDeclaration[209,261]
            id: Identifier[218,222] name="test"
            body: BlockStatement[224,261]
              body[0]: ExpressionStatement[225,249]
                expression: CallExpression[225,248]
                  callee: MemberExpression[225,236]
                    object: Identifier[225,231] name="events"
                    property: Identifier[232,236] name="push"
                  arguments: Literal[237,247] value="bad test" raw="\"bad test\""
              body[1]: ReturnStatement[249,260]
                argument: Literal[256,260] value=true raw="true"
          body[4]: ClassDeclaration[261,354]
            id: Identifier[267,272] name="Outer"
            superClass: Identifier[281,285] name="Base"
            body: ClassBody[285,354]
              body: MethodDefinition[286,353] kind="constructor"
                key: Identifier[286,297] name="constructor"
                value: FunctionExpression[297,353]
                  body: BlockStatement[299,353]
                    body: ExpressionStatement[300,352]
                      expression: CallExpression[300,352]
                        callee: ArrowFunctionExpression[301,349]
                          body: BlockStatement[305,349]
                            body[0]: ExpressionStatement[306,324]
                              expression: CallExpression[306,323]
                                callee: Super[306,311]
                                arguments: CallExpression[312,322]
                                  callee: Identifier[312,320] name="argument"
                            body[1]: ExpressionStatement[324,348]
                              expression: ConditionalExpression[324,348]
                                test: CallExpression[324,330]
                                  callee: Identifier[324,328] name="test"
                                consequent: AssignmentExpression[331,339] operator="="
                                  left: MemberExpression[331,337]
                                    object: ThisExpression[331,335]
                                    property: Identifier[336,337] name="k"
                                  right: Literal[338,339] value=1 raw="1"
                                alternate: AssignmentExpression[340,348] operator="="
                                  left: MemberExpression[340,346]
                                    object: ThisExpression[340,344]
                                    property: Identifier[345,346] name="k"
                                  right: Literal[347,348] value=2 raw="2"
          body[5]: ForStatement[354,433]
            init: AssignmentExpression[358,364] operator="="
              left: Identifier[358,362] name="mode"
              right: Literal[363,364] value=0 raw="0"
            test: BinaryExpression[365,371] operator="<"
              left: Identifier[365,369] name="mode"
              right: Literal[370,371] value=2 raw="2"
            update: UpdateExpression[372,378] operator="++"
              argument: Identifier[372,376] name="mode"
            body: TryStatement[379,433]
              block: BlockStatement[382,393]
                body: ExpressionStatement[383,392]
                  expression: NewExpression[383,392]
                    callee: Identifier[387,392] name="Outer"
              handler: CatchClause[393,433]
                param: Identifier[399,404] name="error"
                body: BlockStatement[405,433]
                  body: ExpressionStatement[406,432]
                    expression: CallExpression[406,432]
                      callee: MemberExpression[406,417]
                        object: Identifier[406,412] name="events"
                        property: Identifier[413,417] name="push"
                      arguments: MemberExpression[418,431]
                        object: Identifier[418,423] name="error"
                        property: Identifier[424,431] name="message"
          body[6]: ExpressionStatement[433,462]
            expression: CallExpression[433,462]
              callee: MemberExpression[433,444]
                object: Identifier[433,440] name="console"
                property: Identifier[441,444] name="log"
              arguments: CallExpression[445,461]
                callee: MemberExpression[445,456]
                  object: Identifier[445,451] name="events"
                  property: Identifier[452,456] name="join"
                arguments: Literal[457,460] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let events = [], mode;
    function argument() {
      events.push("argument");
      if (mode === 1) throw Error("argument throw");
      return mode;
    }
    class Base {
      constructor(value) {
        events.push("super:" + value);
        throw Error("super throw");
      }
    }
    function test() {
      events.push("bad test");
      return true;
    }
    class Outer extends Base {
      constructor() {
        (
          () => {
            super(argument());
            test() ? this.k = 1 : this.k = 2;
          }
        )();
      }
    }
    for (mode = 0; mode < 2; mode++) try {
      new Outer();
    } catch (error) {
      events.push(error.message);
    }
    console.log(events.join(","));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let events=[],mode;function argument(){events.push("argument");if(mode===1)throw Error("argument throw");return mode}class Base{constructor(value){events.push("super:"+value);throw Error("super throw")}}function test(){events.push("bad test");return true}class Outer extends Base{constructor(){(()=>{super(argument());test()?this.k=1:this.k=2})()}}for(mode=0;mode<2;mode++)try{new Outer}catch(error){events.push(error.message)}console.log(events.join(","))})();
```

## prints {"compress":{"passes":2,"ecma":2020,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
{let events=[],mode;class Base{constructor(value){events.push(`super:`+value);throw Error(`super throw`)}}class Outer extends Base{constructor(){super(function(){events.push(`argument`);if(mode===1)throw Error(`argument throw`);return mode}()),events.push(`bad test`),this.k=1}}for(mode=0;mode<2;mode++)try{new Outer}catch(error){events.push(error.message)}console.log(events.join(`,`))}
```

## prints {"mode":"copy"}: code

```
(()=>{let events=[],mode;function argument(){events.push("argument");if(mode===1)throw Error("argument throw");return mode}class Base{constructor(value){events.push("super:"+value);throw Error("super throw")}}function test(){events.push("bad test");return true}class Outer extends Base{constructor(){(()=>{super(argument());test()?this.k=1:this.k=2})()}}for(mode=0;mode<2;mode++)try{new Outer}catch(error){events.push(error.message)}console.log(events.join(","))})();

```
