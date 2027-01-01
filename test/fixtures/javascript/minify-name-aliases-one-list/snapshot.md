## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,32] )[32,33] {[34,35] name[37,40] .[40,41] name[41,45] ([45,46] name[46,51] )[51,52] ;[52,53] return[55,61] name[62,67] ;[67,68] }[69,70] function[71,79] name[80,83] ([83,84] name[84,85] ,[85,86] name[87,88] ,[88,89] name[90,91] ,[91,92] name[93,94] ,[94,95] name[96,97] )[97,98] {[99,100] comment[102,161|104,161|102,104]// var[163,166] name[167,171] =[172,173] name[174,175] ;[175,176] name[178,181] ([181,182] name[182,186] )[186,187] ;[187,188] name[190,193] ([193,194] name[194,198] +/-[199,200] num[201,202] )[202,203] ;[203,204] comment[206,249|208,249|206,208]// var[251,254] name[255,262] =[263,264] name[265,266] ;[266,267] name[269,272] .[272,273] name[273,277] ([277,278] delete[278,284] name[285,292] )[292,293] ;[293,294] comment[296,348|298,348|296,298]// name[350,353] ([353,354] name[354,359] )[359,360] ;[360,361] name[363,366] ([366,367] name[367,372] )[372,373] ;[373,374] var[376,379] name[380,385] =[386,387] name[388,389] ;[389,390] comment[392,442|394,442|392,394]// if[444,446] ([447,448] name[448,449] )[449,450] {[451,452] var[455,458] name[459,464] =[465,466] name[467,468] ;[468,469] name[472,475] ([475,476] name[476,481] )[481,482] ;[482,483] }[485,486] name[488,491] ([491,492] name[492,497] )[497,498] ;[498,499] comment[501,545|503,545|501,503]// if[547,549] ([550,551] name[551,552] )[552,553] {[554,555] var[558,561] name[562,567] =[568,569] name[570,571] ;[571,572] name[575,578] ([578,579] name[579,584] )[584,585] ;[585,586] }[588,589] comment[591,648|593,648|591,593]// {[650,651] name[654,657] name[658,662] =[663,664] string[665,673|666,672]="shadow" ;[673,674] name[677,680] ([680,681] name[681,685] )[685,686] ;[686,687] }[689,690] return[692,698] [[699,700] name[700,704] ,[704,705] name[706,713] ,[713,714] name[715,720] ,[720,721] name[722,727] ][727,728] ;[728,729] }[730,731] name[732,735] .[735,736] name[736,740] ([740,741] name[741,744] ([744,745] num[745,746] ,[746,747] num[748,749] ,[749,750] num[751,752] ,[752,753] num[754,755] ,[755,756] num[757,758] )[758,759] .[759,760] name[760,764] ([764,765] string[765,768|766,767]="|" )[768,769] )[769,770] ;[770,771] name[772,775] .[775,776] name[776,780] ([780,781] name[781,784] ([784,785] num[785,786] ,[786,787] num[788,789] ,[789,790] num[791,792] ,[792,793] num[794,795] ,[795,796] num[797,798] )[798,799] .[799,800] name[800,804] ([804,805] string[805,808|806,807]="|" )[808,809] )[809,810] ;[810,811] name[812,819] .[819,820] name[820,823] ([823,824] name[824,827] .[827,828] name[828,832] ([832,833] string[833,836|834,835]="," )[836,837] )[837,838] ;[838,839] end=840
```

## parses: tree

```
Program[0,840] sourceType="script"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,70]
    id: Identifier[23,26] name="use"
    params: Identifier[27,32] name="value"
    body: BlockStatement[34,70]
      body[0]: ExpressionStatement[37,53]
        expression: CallExpression[37,52]
          callee: MemberExpression[37,45]
            object: Identifier[37,40] name="log"
            property: Identifier[41,45] name="push"
          arguments: Identifier[46,51] name="value"
      body[1]: ReturnStatement[55,68]
        argument: Identifier[62,67] name="value"
  body[2]: FunctionDeclaration[71,731]
    id: Identifier[80,83] name="run"
    params[0]: Identifier[84,85] name="a"
    params[1]: Identifier[87,88] name="c"
    params[2]: Identifier[90,91] name="d"
    params[3]: Identifier[93,94] name="e"
    params[4]: Identifier[96,97] name="k"
    body: BlockStatement[99,731]
      body[0]: VariableDeclaration[163,176] kind="var"
        declarations: VariableDeclarator[167,175]
          id: Identifier[167,171] name="kept"
          init: Identifier[174,175] name="a"
      body[1]: ExpressionStatement[178,188]
        expression: CallExpression[178,187]
          callee: Identifier[178,181] name="use"
          arguments: Identifier[182,186] name="kept"
      body[2]: ExpressionStatement[190,204]
        expression: CallExpression[190,203]
          callee: Identifier[190,193] name="use"
          arguments: BinaryExpression[194,202] operator="+"
            left: Identifier[194,198] name="kept"
            right: Literal[201,202] value=1 raw="1"
      body[3]: VariableDeclaration[251,267] kind="var"
        declarations: VariableDeclarator[255,266]
          id: Identifier[255,262] name="deleted"
          init: Identifier[265,266] name="c"
      body[4]: ExpressionStatement[269,294]
        expression: CallExpression[269,293]
          callee: MemberExpression[269,277]
            object: Identifier[269,272] name="log"
            property: Identifier[273,277] name="push"
          arguments: UnaryExpression[278,292] prefix operator="delete"
            argument: Identifier[285,292] name="deleted"
      body[5]: ExpressionStatement[350,361]
        expression: CallExpression[350,360]
          callee: Identifier[350,353] name="use"
          arguments: Identifier[354,359] name="early"
      body[6]: ExpressionStatement[363,374]
        expression: CallExpression[363,373]
          callee: Identifier[363,366] name="use"
          arguments: Identifier[367,372] name="early"
      body[7]: VariableDeclaration[376,390] kind="var"
        declarations: VariableDeclarator[380,389]
          id: Identifier[380,385] name="early"
          init: Identifier[388,389] name="d"
      body[8]: IfStatement[444,486]
        test: Identifier[448,449] name="a"
        consequent: BlockStatement[451,486]
          body[0]: VariableDeclaration[455,469] kind="var"
            declarations: VariableDeclarator[459,468]
              id: Identifier[459,464] name="leaks"
              init: Identifier[467,468] name="e"
          body[1]: ExpressionStatement[472,483]
            expression: CallExpression[472,482]
              callee: Identifier[472,475] name="use"
              arguments: Identifier[476,481] name="leaks"
      body[9]: ExpressionStatement[488,499]
        expression: CallExpression[488,498]
          callee: Identifier[488,491] name="use"
          arguments: Identifier[492,497] name="leaks"
      body[10]: IfStatement[547,589]
        test: Identifier[551,552] name="c"
        consequent: BlockStatement[554,589]
          body[0]: VariableDeclaration[558,572] kind="var"
            declarations: VariableDeclarator[562,571]
              id: Identifier[562,567] name="inner"
              init: Identifier[570,571] name="k"
          body[1]: ExpressionStatement[575,586]
            expression: CallExpression[575,585]
              callee: Identifier[575,578] name="use"
              arguments: Identifier[579,584] name="inner"
      body[11]: BlockStatement[650,690]
        body[0]: VariableDeclaration[654,674] kind="let"
          declarations: VariableDeclarator[658,673]
            id: Identifier[658,662] name="kept"
            init: Literal[665,673] value="shadow" raw="\"shadow\""
        body[1]: ExpressionStatement[677,687]
          expression: CallExpression[677,686]
            callee: Identifier[677,680] name="use"
            arguments: Identifier[681,685] name="kept"
      body[12]: ReturnStatement[692,729]
        argument: ArrayExpression[699,728]
          elements[0]: Identifier[700,704] name="kept"
          elements[1]: Identifier[706,713] name="deleted"
          elements[2]: Identifier[715,720] name="early"
          elements[3]: Identifier[722,727] name="leaks"
  body[3]: ExpressionStatement[732,771]
    expression: CallExpression[732,770]
      callee: MemberExpression[732,740]
        object: Identifier[732,735] name="log"
        property: Identifier[736,740] name="push"
      arguments: CallExpression[741,769]
        callee: MemberExpression[741,764]
          object: CallExpression[741,759]
            callee: Identifier[741,744] name="run"
            arguments[0]: Literal[745,746] value=1 raw="1"
            arguments[1]: Literal[748,749] value=2 raw="2"
            arguments[2]: Literal[751,752] value=3 raw="3"
            arguments[3]: Literal[754,755] value=4 raw="4"
            arguments[4]: Literal[757,758] value=5 raw="5"
          property: Identifier[760,764] name="join"
        arguments: Literal[765,768] value="|" raw="\"|\""
  body[4]: ExpressionStatement[772,811]
    expression: CallExpression[772,810]
      callee: MemberExpression[772,780]
        object: Identifier[772,775] name="log"
        property: Identifier[776,780] name="push"
      arguments: CallExpression[781,809]
        callee: MemberExpression[781,804]
          object: CallExpression[781,799]
            callee: Identifier[781,784] name="run"
            arguments[0]: Literal[785,786] value=0 raw="0"
            arguments[1]: Literal[788,789] value=0 raw="0"
            arguments[2]: Literal[791,792] value=3 raw="3"
            arguments[3]: Literal[794,795] value=4 raw="4"
            arguments[4]: Literal[797,798] value=5 raw="5"
          property: Identifier[800,804] name="join"
        arguments: Literal[805,808] value="|" raw="\"|\""
  body[5]: ExpressionStatement[812,839]
    expression: CallExpression[812,838]
      callee: MemberExpression[812,823]
        object: Identifier[812,819] name="console"
        property: Identifier[820,823] name="log"
      arguments: CallExpression[824,837]
        callee: MemberExpression[824,832]
          object: Identifier[824,827] name="log"
          property: Identifier[828,832] name="join"
        arguments: Literal[833,836] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (13:10)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function use(value){return log.push(value),value}function run(a,c,d,e,k){use(a),use(a+1),log.push(!1),use(early),use(early);var early=d;if(a){var leaks=e;use(leaks)}return use(leaks),c&&use(k),use("shadow"),[a,c,early,leaks]}log.push(run(1,2,3,4,5).join("|"));log.push(run(0,0,3,4,5).join("|"));console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function use(o){return log.push(o),o}function run(o,l,u,a,r){use(o),use(o+1),log.push(!1),use(s),use(s);var s=u;if(o){var n=a;use(n)}return use(n),l&&use(r),use("shadow"),[o,l,s,n]}log.push(run(1,2,3,4,5).join("|")),log.push(run(0,0,3,4,5).join("|")),console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"script"}: code

```
var log=[];function use(o){return log.push(o),o}function run(o,l,u,a,r){use(o),use(o+1),log.push(!1),use(s),use(s);var s=u;if(o){var n=a;use(n)}return use(n),l&&use(r),use("shadow"),[o,l,s,n]}log.push(run(1,2,3,4,5).join("|")),log.push(run(0,0,3,4,5).join("|")),console.log(log.join(","));
```
