## tokenizes: tokens

```
comment[0,72|2,72|0,2]// function[73,81] name[82,83] ([83,84] )[84,85] {[86,87] return[89,95] string[96,102|97,101]="FAIL" ;[102,103] }[104,105] name[106,113] .[113,114] name[114,117] ([117,118] name[118,119] ([119,120] )[120,121] )[121,122] ;[122,123] function[124,132] name[133,134] ([134,135] )[135,136] {[137,138] return[140,146] string[147,153|148,152]="PASS" ;[153,154] }[155,156] ([157,158] function[158,166] ([167,168] )[168,169] {[170,171] function[173,181] name[182,183] ([183,184] )[184,185] {[186,187] return[190,196] name[197,198] ([198,199] )[199,200] ;[200,201] }[203,204] function[206,214] name[215,216] ([216,217] )[217,218] {[219,220] return[223,229] num[230,231] ;[231,232] }[234,235] function[237,245] name[246,247] ([247,248] )[248,249] {[250,251] return[254,260] num[261,262] ;[262,263] }[265,266] name[268,275] .[275,276] name[276,279] ([279,280] name[280,281] ([281,282] )[282,283] )[283,284] ;[284,285] }[286,287] )[287,288] ([288,289] )[289,290] ;[290,291] name[292,299] .[299,300] name[300,303] ([303,304] ([306,307] function[307,315] ([316,317] name[317,318] )[318,319] {[320,321] function[324,332] name[333,334] ([334,335] )[335,336] {[337,338] return[342,348] num[349,350] ;[350,351] }[354,355] function[358,366] name[367,368] ([368,369] )[369,370] {[371,372] return[376,382] num[383,384] ;[384,385] }[388,389] return[392,398] name[399,400] ([400,401] )[401,402] ;[402,403] }[405,406] )[406,407] ([407,408] string[408,411|409,410]="x" )[411,412] )[413,414] ;[414,415] comment[416,483|418,483|416,418]// ([484,485] function[485,493] ([494,495] )[495,496] {[497,498] function[500,508] name[509,510] ([510,511] )[511,512] {[513,514] return[517,523] num[524,525] ;[525,526] }[528,529] if[531,533] ([534,535] name[535,536] )[536,537] {[538,539] function[542,550] name[551,552] ([552,553] )[553,554] {[555,556] return[560,566] num[567,568] ;[568,569] }[572,573] }[575,576] name[578,585] .[585,586] name[586,589] ([589,590] name[590,591] ([591,592] )[592,593] )[593,594] ;[594,595] function[597,605] name[606,607] ([607,608] )[608,609] {[610,611] return[614,620] num[621,622] ;[622,623] }[625,626] }[627,628] )[628,629] ([629,630] )[630,631] ;[631,632] ([633,634] function[634,642] ([643,644] )[644,645] {[646,647] var[649,652] name[653,654] =[655,656] num[657,658] ;[658,659] function[661,669] name[670,671] ([671,672] )[672,673] {[674,675] }[675,676] function[678,686] name[687,688] ([688,689] )[689,690] {[691,692] }[692,693] name[695,702] .[702,703] name[703,706] ([706,707] typeof[707,713] name[714,715] )[715,716] ;[716,717] }[718,719] )[719,720] ([720,721] )[721,722] ;[722,723] end=724
```

## parses: tree

```
Program[0,724] sourceType="script"
  body[0]: FunctionDeclaration[73,105]
    id: Identifier[82,83] name="f"
    body: BlockStatement[86,105]
      body: ReturnStatement[89,103]
        argument: Literal[96,102] value="FAIL" raw="\"FAIL\""
  body[1]: ExpressionStatement[106,123]
    expression: CallExpression[106,122]
      callee: MemberExpression[106,117]
        object: Identifier[106,113] name="console"
        property: Identifier[114,117] name="log"
      arguments: CallExpression[118,121]
        callee: Identifier[118,119] name="f"
  body[2]: FunctionDeclaration[124,156]
    id: Identifier[133,134] name="f"
    body: BlockStatement[137,156]
      body: ReturnStatement[140,154]
        argument: Literal[147,153] value="PASS" raw="\"PASS\""
  body[3]: ExpressionStatement[157,291]
    expression: CallExpression[157,290]
      callee: FunctionExpression[158,287]
        body: BlockStatement[170,287]
          body[0]: FunctionDeclaration[173,204]
            id: Identifier[182,183] name="g"
            body: BlockStatement[186,204]
              body: ReturnStatement[190,201]
                argument: CallExpression[197,200]
                  callee: Identifier[197,198] name="h"
          body[1]: FunctionDeclaration[206,235]
            id: Identifier[215,216] name="h"
            body: BlockStatement[219,235]
              body: ReturnStatement[223,232]
                argument: Literal[230,231] value=1 raw="1"
          body[2]: FunctionDeclaration[237,266]
            id: Identifier[246,247] name="g"
            body: BlockStatement[250,266]
              body: ReturnStatement[254,263]
                argument: Literal[261,262] value=7 raw="7"
          body[3]: ExpressionStatement[268,285]
            expression: CallExpression[268,284]
              callee: MemberExpression[268,279]
                object: Identifier[268,275] name="console"
                property: Identifier[276,279] name="log"
              arguments: CallExpression[280,283]
                callee: Identifier[280,281] name="g"
  body[4]: ExpressionStatement[292,415]
    expression: CallExpression[292,414]
      callee: MemberExpression[292,303]
        object: Identifier[292,299] name="console"
        property: Identifier[300,303] name="log"
      arguments: CallExpression[306,412]
        callee: FunctionExpression[307,406]
          params: Identifier[317,318] name="a"
          body: BlockStatement[320,406]
            body[0]: FunctionDeclaration[324,355]
              id: Identifier[333,334] name="a"
              body: BlockStatement[337,355]
                body: ReturnStatement[342,351]
                  argument: Literal[349,350] value=1 raw="1"
            body[1]: FunctionDeclaration[358,389]
              id: Identifier[367,368] name="a"
              body: BlockStatement[371,389]
                body: ReturnStatement[376,385]
                  argument: Literal[383,384] value=2 raw="2"
            body[2]: ReturnStatement[392,403]
              argument: CallExpression[399,402]
                callee: Identifier[399,400] name="a"
        arguments: Literal[408,411] value="x" raw="\"x\""
  body[5]: ExpressionStatement[484,632]
    expression: CallExpression[484,631]
      callee: FunctionExpression[485,628]
        body: BlockStatement[497,628]
          body[0]: FunctionDeclaration[500,529]
            id: Identifier[509,510] name="k"
            body: BlockStatement[513,529]
              body: ReturnStatement[517,526]
                argument: Literal[524,525] value=1 raw="1"
          body[1]: IfStatement[531,576]
            test: Identifier[535,536] name="k"
            consequent: BlockStatement[538,576]
              body: FunctionDeclaration[542,573]
                id: Identifier[551,552] name="k"
                body: BlockStatement[555,573]
                  body: ReturnStatement[560,569]
                    argument: Literal[567,568] value=2 raw="2"
          body[2]: ExpressionStatement[578,595]
            expression: CallExpression[578,594]
              callee: MemberExpression[578,589]
                object: Identifier[578,585] name="console"
                property: Identifier[586,589] name="log"
              arguments: CallExpression[590,593]
                callee: Identifier[590,591] name="k"
          body[3]: FunctionDeclaration[597,626]
            id: Identifier[606,607] name="k"
            body: BlockStatement[610,626]
              body: ReturnStatement[614,623]
                argument: Literal[621,622] value=3 raw="3"
  body[6]: ExpressionStatement[633,723]
    expression: CallExpression[633,722]
      callee: FunctionExpression[634,719]
        body: BlockStatement[646,719]
          body[0]: VariableDeclaration[649,659] kind="var"
            declarations: VariableDeclarator[653,658]
              id: Identifier[653,654] name="q"
              init: Literal[657,658] value=1 raw="1"
          body[1]: FunctionDeclaration[661,676]
            id: Identifier[670,671] name="q"
            body: BlockStatement[674,676]
          body[2]: FunctionDeclaration[678,693]
            id: Identifier[687,688] name="q"
            body: BlockStatement[691,693]
          body[3]: ExpressionStatement[695,717]
            expression: CallExpression[695,716]
              callee: MemberExpression[695,706]
                object: Identifier[695,702] name="console"
                property: Identifier[703,706] name="log"
              arguments: UnaryExpression[707,715] prefix operator="typeof"
                argument: Identifier[714,715] name="q"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'f' has already been declared (6:9)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("PASS"),console.log(7),console.log(2),function(){function k(){return 1}if(k){function k(){return 2}}console.log(k());function k(){return 3}}(),function(){var q=1;function q(){}function q(){}console.log(typeof q)}();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return"FAIL"}console.log(f());function f(){return"PASS"}console.log(7),console.log(2),function(){function k(){return 1}if(k){function k(){return 2}}console.log(k());function k(){return 3}}(),function(){var q=1;function q(){}function q(){}console.log(typeof q)}();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function f(){return"FAIL"}console.log(f());function f(){return"PASS"}console.log(7),console.log(2),function(){function n(){return 1}if(n){function n(){return 2}}console.log(n());function n(){return 3}}(),function(){var n=1;function n(){}function n(){}console.log(typeof n)}();
```
