## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,154|79,154|77,79]// var[155,158] name[159,164] =[165,166] num[167,170] ;[170,171] ([172,173] function[173,181] ([182,183] )[183,184] {[185,186] var[188,191] name[192,196] ;[196,197] name[199,202] ([202,203] ([203,204] name[204,208] =[209,210] name[211,216] )[216,217] ==/!=/===/!==[218,221] null[222,226] &&[227,229] name[230,234] ==/!=/===/!==[235,238] void[239,243] num[244,245] ?[246,247] name[248,252] :[253,254] string[255,261|256,260]="none" )[261,262] ;[262,263] }[264,265] )[265,266] ([266,267] )[267,268] ;[268,269] ([270,271] function[271,279] ([280,281] )[281,282] {[283,284] var[286,289] name[290,294] ;[294,295] name[297,300] ([300,301] ([301,302] name[302,306] =[307,308] name[309,314] .[314,315] name[315,322] )[322,323] ==/!=/===/!==[324,326] null[327,331] ?[332,333] string[334,340|335,339]="none" :[341,342] name[343,347] )[347,348] ;[348,349] }[350,351] )[351,352] ([352,353] )[353,354] ;[354,355] ([356,357] function[357,365] ([366,367] )[367,368] {[369,370] var[372,375] name[376,380] ;[380,381] name[383,386] ([386,387] ([387,388] name[388,392] =[393,394] name[395,400] )[400,401] ==/!=/===/!==[402,405] null[406,410] ||[411,413] name[414,418] ==/!=/===/!==[419,422] void[423,427] num[428,429] ?[430,431] void[432,436] num[437,438] :[439,440] name[441,445] .[445,446] name[446,452] )[452,453] ;[453,454] }[455,456] )[456,457] ([457,458] )[458,459] ;[459,460] ([461,462] function[462,470] ([471,472] )[472,473] {[474,475] var[477,480] name[481,485] ;[485,486] name[488,491] ([491,492] ([492,493] name[493,497] =[498,499] new[500,503] name[504,510] ([510,511] string[511,514|512,513]="/" )[514,515] .[515,516] name[516,522] )[522,523] ==/!=/===/!==[524,527] null[528,532] &&[533,535] name[536,540] ==/!=/===/!==[541,544] void[545,549] num[550,551] ?[552,553] name[554,558] :[559,560] string[561,567|562,566]="none" )[567,568] ;[568,569] }[570,571] )[571,572] ([572,573] )[573,574] ;[574,575] with[576,580] ([581,582] {[582,583] name[584,589] :[589,590] num[591,592] }[593,594] )[594,595] {[596,597] name[599,602] ([602,603] name[603,608] )[608,609] ;[609,610] }[611,612] end=613
```

## parses: tree

```
Program[0,613] sourceType="script"
  body[0]: VariableDeclaration[155,171] kind="var"
    declarations: VariableDeclarator[159,170]
      id: Identifier[159,164] name="given"
      init: Literal[167,170] value=100 raw="100"
  body[1]: ExpressionStatement[172,269]
    expression: CallExpression[172,268]
      callee: FunctionExpression[173,265]
        body: BlockStatement[185,265]
          body[0]: VariableDeclaration[188,197] kind="var"
            declarations: VariableDeclarator[192,196]
              id: Identifier[192,196] name="held"
          body[1]: ExpressionStatement[199,263]
            expression: CallExpression[199,262]
              callee: Identifier[199,202] name="say"
              arguments: ConditionalExpression[203,261]
                test: LogicalExpression[203,245] operator="&&"
                  left: BinaryExpression[203,226] operator="!=="
                    left: AssignmentExpression[204,216] operator="="
                      left: Identifier[204,208] name="held"
                      right: Identifier[211,216] name="given"
                    right: Literal[222,226] raw="null"
                  right: BinaryExpression[230,245] operator="!=="
                    left: Identifier[230,234] name="held"
                    right: UnaryExpression[239,245] prefix operator="void"
                      argument: Literal[244,245] value=0 raw="0"
                consequent: Identifier[248,252] name="held"
                alternate: Literal[255,261] value="none" raw="\"none\""
  body[2]: ExpressionStatement[270,355]
    expression: CallExpression[270,354]
      callee: FunctionExpression[271,351]
        body: BlockStatement[283,351]
          body[0]: VariableDeclaration[286,295] kind="var"
            declarations: VariableDeclarator[290,294]
              id: Identifier[290,294] name="held"
          body[1]: ExpressionStatement[297,349]
            expression: CallExpression[297,348]
              callee: Identifier[297,300] name="say"
              arguments: ConditionalExpression[301,347]
                test: BinaryExpression[301,331] operator="=="
                  left: AssignmentExpression[302,322] operator="="
                    left: Identifier[302,306] name="held"
                    right: MemberExpression[309,322]
                      object: Identifier[309,314] name="given"
                      property: Identifier[315,322] name="missing"
                  right: Literal[327,331] raw="null"
                consequent: Literal[334,340] value="none" raw="\"none\""
                alternate: Identifier[343,347] name="held"
  body[3]: ExpressionStatement[356,460]
    expression: CallExpression[356,459]
      callee: FunctionExpression[357,456]
        body: BlockStatement[369,456]
          body[0]: VariableDeclaration[372,381] kind="var"
            declarations: VariableDeclarator[376,380]
              id: Identifier[376,380] name="held"
          body[1]: ExpressionStatement[383,454]
            expression: CallExpression[383,453]
              callee: Identifier[383,386] name="say"
              arguments: ConditionalExpression[387,452]
                test: LogicalExpression[387,429] operator="||"
                  left: BinaryExpression[387,410] operator="==="
                    left: AssignmentExpression[388,400] operator="="
                      left: Identifier[388,392] name="held"
                      right: Identifier[395,400] name="given"
                    right: Literal[406,410] raw="null"
                  right: BinaryExpression[414,429] operator="==="
                    left: Identifier[414,418] name="held"
                    right: UnaryExpression[423,429] prefix operator="void"
                      argument: Literal[428,429] value=0 raw="0"
                consequent: UnaryExpression[432,438] prefix operator="void"
                  argument: Literal[437,438] value=0 raw="0"
                alternate: MemberExpression[441,452]
                  object: Identifier[441,445] name="held"
                  property: Identifier[446,452] name="length"
  body[4]: ExpressionStatement[461,575]
    expression: CallExpression[461,574]
      callee: FunctionExpression[462,571]
        body: BlockStatement[474,571]
          body[0]: VariableDeclaration[477,486] kind="var"
            declarations: VariableDeclarator[481,485]
              id: Identifier[481,485] name="held"
          body[1]: ExpressionStatement[488,569]
            expression: CallExpression[488,568]
              callee: Identifier[488,491] name="say"
              arguments: ConditionalExpression[492,567]
                test: LogicalExpression[492,551] operator="&&"
                  left: BinaryExpression[492,532] operator="!=="
                    left: AssignmentExpression[493,522] operator="="
                      left: Identifier[493,497] name="held"
                      right: MemberExpression[500,522]
                        object: NewExpression[500,515]
                          callee: Identifier[504,510] name="RegExp"
                          arguments: Literal[511,514] value="/" raw="\"/\""
                        property: Identifier[516,522] name="source"
                    right: Literal[528,532] raw="null"
                  right: BinaryExpression[536,551] operator="!=="
                    left: Identifier[536,540] name="held"
                    right: UnaryExpression[545,551] prefix operator="void"
                      argument: Literal[550,551] value=0 raw="0"
                consequent: Identifier[554,558] name="held"
                alternate: Literal[561,567] value="none" raw="\"none\""
  body[5]: WithStatement[576,612]
    object: ObjectExpression[582,594]
      properties: Property[584,592] kind="init"
        key: Identifier[584,589] name="given"
        value: Literal[591,592] value=1 raw="1"
    body: BlockStatement[596,612]
      body: ExpressionStatement[599,610]
        expression: CallExpression[599,609]
          callee: Identifier[599,602] name="say"
          arguments: Identifier[603,608] name="given"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (20:0)
```

## prints {"mode":"minify","sourceType":"script","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
var given=100;say(given??`none`);say(given.missing??`none`);(function(){var held;say((held=given)==null?void 0:held.length)})();say(RegExp(`/`).source??`none`);with({given:1})say(given);
```

## prints {"mode":"minify","sourceType":"script","compress":{"passes":2,"ecma":2020},"ecma":2020,"mangle":true}: code

```
var given=100;say(given??`none`),say(given.missing??`none`),function(){var n;say((n=given)==null?void 0:n.length)}(),say(RegExp(`/`).source??`none`);with({given:1})say(given);
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":true,"passes":2,"ecma":2020},"ecma":2020,"mangle":false}: code

```
var given=100;say(given??`none`);say(given.missing??`none`);(function(){var held;say((held=given)==null?void 0:held.length)})();say(RegExp(`/`).source??`none`);with({given:1})say(given);
```
