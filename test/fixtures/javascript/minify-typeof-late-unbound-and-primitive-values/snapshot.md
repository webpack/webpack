## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,25] =[25,26] string[26,37|27,36]="undefined" ;[37,38] function[38,46] name[47,52] ([52,53] name[53,58] )[58,59] {[59,60] return[60,66] [[67,68] typeof[68,74] name[75,80] ==/!=/===/!==[80,83] name[83,92] ,[92,93] typeof[93,99] name[100,105] ==/!=/===/!==[105,108] name[108,117] ][117,118] }[118,119] name[119,126] .[126,127] name[127,130] ([130,131] name[131,136] ([136,137] name[137,146] )[146,147] ,[147,148] name[148,153] ([153,154] {[154,155] }[155,156] )[156,157] )[157,158] ;[158,159] name[159,166] .[166,167] name[167,170] ([170,171] typeof[171,177] name[178,190] ==/!=/===/!==[190,193] name[193,202] ,[202,203] typeof[203,209] name[210,222] ==/!=/===/!==[222,225] name[225,234] ,[234,235] name[235,239] .[239,240] name[240,249] ([249,250] [[250,251] name[251,260] ,[260,261] null[261,265] ,[265,266] num[266,267] ,[267,268] string[268,270|269,269]="" ,[270,271] name[271,277] ([277,278] string[278,281|279,280]="s" )[281,282] ,[282,283] function[283,291] ([291,292] )[292,293] {[293,294] }[294,295] ,[295,296] {[296,297] }[297,298] ][298,299] .[299,300] name[300,303] ([303,304] name[304,309] )[309,310] )[310,311] )[311,312] }[312,313] )[313,314] ([314,315] )[315,316] ;[316,317] end=318
```

## parses: tree

```
Program[0,318] sourceType="module"
  body: ExpressionStatement[0,317]
    expression: CallExpression[0,316]
      callee: FunctionExpression[1,313]
        body: BlockStatement[11,313]
          body[0]: VariableDeclaration[12,38] kind="var"
            declarations: VariableDeclarator[16,37]
              id: Identifier[16,25] name="UNDEFINED"
              init: Literal[26,37] value="undefined" raw="\"undefined\""
          body[1]: FunctionDeclaration[38,119]
            id: Identifier[47,52] name="check"
            params: Identifier[53,58] name="value"
            body: BlockStatement[59,119]
              body: ReturnStatement[60,118]
                argument: ArrayExpression[67,118]
                  elements[0]: BinaryExpression[68,92] operator="==="
                    left: UnaryExpression[68,80] prefix operator="typeof"
                      argument: Identifier[75,80] name="value"
                    right: Identifier[83,92] name="UNDEFINED"
                  elements[1]: BinaryExpression[93,117] operator="!=="
                    left: UnaryExpression[93,105] prefix operator="typeof"
                      argument: Identifier[100,105] name="value"
                    right: Identifier[108,117] name="UNDEFINED"
          body[2]: ExpressionStatement[119,159]
            expression: CallExpression[119,158]
              callee: MemberExpression[119,130]
                object: Identifier[119,126] name="console"
                property: Identifier[127,130] name="log"
              arguments[0]: CallExpression[131,147]
                callee: Identifier[131,136] name="check"
                arguments: Identifier[137,146] name="undefined"
              arguments[1]: CallExpression[148,157]
                callee: Identifier[148,153] name="check"
                arguments: ObjectExpression[154,156]
          body[3]: ExpressionStatement[159,312]
            expression: CallExpression[159,312]
              callee: MemberExpression[159,170]
                object: Identifier[159,166] name="console"
                property: Identifier[167,170] name="log"
              arguments[0]: BinaryExpression[171,202] operator="==="
                left: UnaryExpression[171,190] prefix operator="typeof"
                  argument: Identifier[178,190] name="R600_MISSING"
                right: Identifier[193,202] name="UNDEFINED"
              arguments[1]: BinaryExpression[203,234] operator="!=="
                left: UnaryExpression[203,222] prefix operator="typeof"
                  argument: Identifier[210,222] name="R600_MISSING"
                right: Identifier[225,234] name="UNDEFINED"
              arguments[2]: CallExpression[235,311]
                callee: MemberExpression[235,249]
                  object: Identifier[235,239] name="JSON"
                  property: Identifier[240,249] name="stringify"
                arguments: CallExpression[250,310]
                  callee: MemberExpression[250,303]
                    object: ArrayExpression[250,299]
                      elements[0]: Identifier[251,260] name="undefined"
                      elements[1]: Literal[261,265] raw="null"
                      elements[2]: Literal[266,267] value=0 raw="0"
                      elements[3]: Literal[268,270] raw="\"\""
                      elements[4]: CallExpression[271,282]
                        callee: Identifier[271,277] name="Symbol"
                        arguments: Literal[278,281] value="s" raw="\"s\""
                      elements[5]: FunctionExpression[283,295]
                        body: BlockStatement[293,295]
                      elements[6]: ObjectExpression[296,298]
                    property: Identifier[300,303] name="map"
                  arguments: Identifier[304,309] name="check"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var UNDEFINED = "undefined";
    function check(value) {
      return [typeof value === UNDEFINED, typeof value !== UNDEFINED];
    }
    console.log(check(undefined), check({}));
    console.log(
      typeof R600_MISSING === UNDEFINED,
      typeof R600_MISSING !== UNDEFINED,
      JSON.stringify(
        [undefined, null, 0, "", Symbol("s"), function () {}, {}].map(check)
      )
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var UNDEFINED="undefined";function check(value){return[typeof value===UNDEFINED,typeof value!==UNDEFINED]}console.log(check(undefined),check({}));console.log(typeof R600_MISSING===UNDEFINED,typeof R600_MISSING!==UNDEFINED,JSON.stringify([undefined,null,0,"",Symbol("s"),function(){},{}].map(check)))})();
```

## prints {"compress":{"defaults":true,"passes":2,"pure_getters":false},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
!function(){function check(value){return[typeof value>`u`,typeof value<`u`]}console.log(check(void 0),check({})),console.log(typeof R600_MISSING>`u`,typeof R600_MISSING<`u`,JSON.stringify([void 0,null,0,``,Symbol(`s`),function(){},{}].map(check)))}();
```

## prints {"mode":"copy"}: code

```
(function(){var UNDEFINED="undefined";function check(value){return [typeof value===UNDEFINED,typeof value!==UNDEFINED]}console.log(check(undefined),check({}));console.log(typeof R600_MISSING===UNDEFINED,typeof R600_MISSING!==UNDEFINED,JSON.stringify([undefined,null,0,"",Symbol("s"),function(){},{}].map(check)))})();

```

## prints {"mode":"minify","compress":{"pure_getters":false},"mangle":false,"module":false}: code

```
!function(){function check(value){return[typeof value>"u",typeof value<"u"]}console.log(check(void 0),check({})),console.log(typeof R600_MISSING>"u",typeof R600_MISSING<"u",JSON.stringify([void 0,null,0,"",Symbol("s"),function(){},{}].map(check)))}();
```

## prints {"mode":"minify","ecma":2020,"compress":{"pure_getters":false},"mangle":false,"module":false}: code

```
!function(){function check(value){return[typeof value>`u`,typeof value<`u`]}console.log(check(void 0),check({})),console.log(typeof R600_MISSING>`u`,typeof R600_MISSING<`u`,JSON.stringify([void 0,null,0,``,Symbol(`s`),function(){},{}].map(check)))}();
```

## prints {"mode":"minify","ecma":2020,"compress":{"pure_getters":false},"mangle":false,"module":false,"map":true}: code

```
!function(){function check(value){return[typeof value>`u`,typeof value<`u`]}console.log(check(void 0),check({})),console.log(typeof R600_MISSING>`u`,typeof R600_MISSING<`u`,JSON.stringify([void 0,null,0,``,Symbol(`s`),function(){},{}].map(check)))}();
```

## prints {"mode":"minify","ecma":2020,"compress":{"pure_getters":false},"mangle":false,"module":false,"map":true}: map

```
1:0 ! <- 1:0
1:1 function(){ <- 1:1
1:12 function  <- 1:38
1:21 check( <- 1:47 check
1:27 value){ <- 1:53 value
1:34 return <- 1:60
1:40 [ <- 1:67
1:41 typeof  <- 1:68
1:48 value> <- 1:75 value
1:54 `u`, <- 1:68
1:58 typeof  <- 1:93
1:65 value< <- 1:100 value
1:71 `u`]} <- 1:93
1:76 console.log( <- 1:119 console
1:88 check( <- 1:131 check
1:94 void 0), <- 1:137
1:102 check( <- 1:148 check
1:108 {})), <- 1:154
1:113 console.log( <- 1:159 console
1:125 typeof  <- 1:171
1:132 R600_MISSING> <- 1:178 R600_MISSING
1:145 `u`, <- 1:171
1:149 typeof  <- 1:203
1:156 R600_MISSING< <- 1:210 R600_MISSING
1:169 `u`, <- 1:203
1:173 JSON.stringify( <- 1:235 JSON
1:188 [ <- 1:250
1:189 void 0, <- 1:251
1:196 null, <- 1:261
1:201 0, <- 1:266
1:203 ``, <- 1:268
1:206 Symbol( <- 1:271 Symbol
1:213 `s`), <- 1:278
1:218 function(){}, <- 1:283
1:231 {}].map( <- 1:296
1:239 check)))}(); <- 1:304 check
```
