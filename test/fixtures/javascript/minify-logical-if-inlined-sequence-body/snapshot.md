## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,30] ([30,31] name[31,32] )[32,33] {[34,35] function[37,45] name[46,50] ([50,51] )[51,52] {[53,54] name[57,60] .[60,61] name[61,65] ([65,66] string[66,73|67,72]="first" )[73,74] ;[74,75] name[78,81] .[81,82] name[82,86] ([86,87] string[87,95|88,94]="second" )[95,96] ;[96,97] }[99,100] if[102,104] ([105,106] name[106,107] )[107,108] name[109,113] ([113,114] )[114,115] ;[115,116] }[117,118] function[119,127] name[128,133] ([133,134] name[134,135] )[135,136] {[137,138] function[140,148] name[149,153] ([153,154] )[154,155] {[156,157] name[160,163] .[163,164] name[164,168] ([168,169] string[169,174|170,173]="one" )[174,175] ;[175,176] name[179,182] .[182,183] name[183,187] ([187,188] string[188,193|189,192]="two" )[193,194] ;[194,195] }[197,198] switch[200,206] ([207,208] name[208,209] )[209,210] {[211,212] case[215,219] num[220,221] :[221,222] name[226,230] ([230,231] )[231,232] ;[232,233] }[235,236] }[237,238] name[239,246] ([246,247] num[247,248] )[248,249] ;[249,250] name[251,258] ([258,259] num[259,260] )[260,261] ;[261,262] name[263,268] ([268,269] num[269,270] )[270,271] ;[271,272] name[273,278] ([278,279] num[279,280] )[280,281] ;[281,282] name[283,290] .[290,291] name[291,294] ([294,295] name[295,298] .[298,299] name[299,303] ([303,304] )[304,305] )[305,306] ;[306,307] end=308
```

## parses: tree

```
Program[0,308] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,118]
    id: Identifier[23,30] name="guarded"
    params: Identifier[31,32] name="x"
    body: BlockStatement[34,118]
      body[0]: FunctionDeclaration[37,100]
        id: Identifier[46,50] name="both"
        body: BlockStatement[53,100]
          body[0]: ExpressionStatement[57,75]
            expression: CallExpression[57,74]
              callee: MemberExpression[57,65]
                object: Identifier[57,60] name="log"
                property: Identifier[61,65] name="push"
              arguments: Literal[66,73] value="first" raw="\"first\""
          body[1]: ExpressionStatement[78,97]
            expression: CallExpression[78,96]
              callee: MemberExpression[78,86]
                object: Identifier[78,81] name="log"
                property: Identifier[82,86] name="push"
              arguments: Literal[87,95] value="second" raw="\"second\""
      body[1]: IfStatement[102,116]
        test: Identifier[106,107] name="x"
        consequent: ExpressionStatement[109,116]
          expression: CallExpression[109,115]
            callee: Identifier[109,113] name="both"
  body[2]: FunctionDeclaration[119,238]
    id: Identifier[128,133] name="cased"
    params: Identifier[134,135] name="x"
    body: BlockStatement[137,238]
      body[0]: FunctionDeclaration[140,198]
        id: Identifier[149,153] name="both"
        body: BlockStatement[156,198]
          body[0]: ExpressionStatement[160,176]
            expression: CallExpression[160,175]
              callee: MemberExpression[160,168]
                object: Identifier[160,163] name="log"
                property: Identifier[164,168] name="push"
              arguments: Literal[169,174] value="one" raw="\"one\""
          body[1]: ExpressionStatement[179,195]
            expression: CallExpression[179,194]
              callee: MemberExpression[179,187]
                object: Identifier[179,182] name="log"
                property: Identifier[183,187] name="push"
              arguments: Literal[188,193] value="two" raw="\"two\""
      body[1]: SwitchStatement[200,236]
        discriminant: Identifier[208,209] name="x"
        cases: SwitchCase[215,233]
          test: Literal[220,221] value=1 raw="1"
          consequent: ExpressionStatement[226,233]
            expression: CallExpression[226,232]
              callee: Identifier[226,230] name="both"
  body[3]: ExpressionStatement[239,250]
    expression: CallExpression[239,249]
      callee: Identifier[239,246] name="guarded"
      arguments: Literal[247,248] value=0 raw="0"
  body[4]: ExpressionStatement[251,262]
    expression: CallExpression[251,261]
      callee: Identifier[251,258] name="guarded"
      arguments: Literal[259,260] value=1 raw="1"
  body[5]: ExpressionStatement[263,272]
    expression: CallExpression[263,271]
      callee: Identifier[263,268] name="cased"
      arguments: Literal[269,270] value=0 raw="0"
  body[6]: ExpressionStatement[273,282]
    expression: CallExpression[273,281]
      callee: Identifier[273,278] name="cased"
      arguments: Literal[279,280] value=1 raw="1"
  body[7]: ExpressionStatement[283,307]
    expression: CallExpression[283,306]
      callee: MemberExpression[283,294]
        object: Identifier[283,290] name="console"
        property: Identifier[291,294] name="log"
      arguments: CallExpression[295,305]
        callee: MemberExpression[295,303]
          object: Identifier[295,298] name="log"
          property: Identifier[299,303] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function guarded(x){function both(){log.push("first");log.push("second")}if(x)both()}function cased(x){function both(){log.push("one");log.push("two")}switch(x){case 1:both()}}guarded(0);guarded(1);cased(0);cased(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function guarded(x){if(x)log.push("first"),log.push("second")}function cased(x){if(x===1)log.push("one"),log.push("two")}guarded(0),guarded(1),cased(0),cased(1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function guarded(x){if(x)log.push(`first`),log.push(`second`)}function cased(x){if(x===1)log.push(`one`),log.push(`two`)}guarded(0),guarded(1),cased(0),cased(1),console.log(log.join());
```
