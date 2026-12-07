## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] ([14,15] function[15,23] ([24,25] )[25,26] {[27,28] var[30,33] name[34,40] =[41,42] name[43,47] ([47,48] string[48,56|49,55]="styled" )[56,57] ;[57,58] name[60,66] .[66,67] name[67,72] =[73,74] true[75,79] ;[79,80] var[82,85] name[86,97] =[98,99] name[100,106] ;[106,107] name[109,112] .[112,113] name[113,117] ([117,118] name[118,129] .[129,130] name[130,134] ,[134,135] name[136,147] .[147,148] name[148,153] ,[153,154] name[155,161] .[161,162] name[162,166] )[166,167] ;[167,168] }[169,170] )[170,171] ([171,172] )[172,173] ;[173,174] ([175,176] function[176,184] ([185,186] )[186,187] {[188,189] function[191,199] name[200,204] ([204,205] )[205,206] {[207,208] }[208,209] name[211,215] .[215,216] name[216,220] =[221,222] string[223,233|224,232]="function" ;[233,234] var[236,239] name[240,249] =[250,251] name[252,256] ;[256,257] name[259,262] .[262,263] name[263,267] ([267,268] name[268,277] .[277,278] name[278,282] ,[282,283] typeof[284,290] name[291,300] ,[300,301] name[302,306] .[306,307] name[307,311] )[311,312] ;[312,313] }[314,315] )[315,316] ([316,317] )[317,318] ;[318,319] ([320,321] function[321,329] ([330,331] name[331,336] )[336,337] {[338,339] var[341,344] name[345,355] =[356,357] name[358,363] ;[363,364] name[366,369] .[369,370] name[370,374] ([374,375] name[375,385] .[385,386] name[386,390] ,[390,391] name[392,402] ==/!=/===/!==[403,406] name[407,412] ,[412,413] name[414,419] .[419,420] name[420,424] )[424,425] ;[425,426] }[427,428] )[428,429] ([429,430] name[430,434] ([434,435] string[435,442|436,441]="param" )[442,443] )[443,444] ;[444,445] ([446,447] function[447,455] ([456,457] )[457,458] {[459,460] name[462,465] .[465,466] name[466,470] ([470,471] typeof[471,477] name[478,483] )[483,484] ;[484,485] var[487,490] name[491,496] =[497,498] name[499,504] ;[504,505] var[507,510] name[511,516] =[517,518] name[519,523] ([523,524] string[524,531|525,530]="later" )[531,532] ;[532,533] name[535,538] .[538,539] name[539,543] ([543,544] name[544,549] ,[549,550] name[551,556] .[556,557] name[557,561] )[561,562] ;[562,563] }[564,565] )[565,566] ([566,567] )[567,568] ;[568,569] ([570,571] function[571,579] ([580,581] )[581,582] {[583,584] var[586,589] name[590,596] =[597,598] name[599,603] ([603,604] string[604,613|605,612]="hoisted" )[613,614] ;[614,615] name[617,623] .[623,624] name[624,628] =[629,630] num[631,632] ;[632,633] function[635,643] name[644,654] ([654,655] )[655,656] {[657,658] return[661,667] typeof[668,674] name[675,680] ;[680,681] }[683,684] name[686,689] .[689,690] name[690,694] ([694,695] name[695,705] ([705,706] )[706,707] )[707,708] ;[708,709] var[711,714] name[715,720] =[721,722] name[723,729] ;[729,730] name[732,735] .[735,736] name[736,740] ([740,741] name[741,746] .[746,747] name[747,751] ,[751,752] name[753,759] .[759,760] name[760,764] )[764,765] ;[765,766] }[767,768] )[768,769] ([769,770] )[770,771] ;[771,772] ([773,774] function[774,782] ([783,784] )[784,785] {[786,787] var[789,792] name[793,799] =[800,801] name[802,806] ([806,807] string[807,814|808,813]="block" )[814,815] ;[815,816] name[818,824] .[824,825] name[825,829] =[830,831] num[832,833] ;[833,834] var[836,839] name[840,845] =[846,847] name[848,854] ;[854,855] {[857,858] name[861,864] name[865,871] =[872,873] num[874,875] ;[875,876] name[879,882] .[882,883] name[883,887] ([887,888] name[888,893] .[893,894] name[894,898] ,[898,899] name[900,906] )[906,907] ;[907,908] }[910,911] name[913,916] .[916,917] name[917,921] ([921,922] name[922,928] .[928,929] name[929,933] ,[933,934] name[935,940] .[940,941] name[941,945] )[945,946] ;[946,947] }[948,949] )[949,950] ([950,951] )[951,952] ;[952,953] function[954,962] name[963,967] ([967,968] name[968,972] )[972,973] {[974,975] return[977,983] {[984,985] name[986,990] :[990,991] name[992,996] }[997,998] ;[998,999] }[1000,1001] name[1002,1009] .[1009,1010] name[1010,1013] ([1013,1014] name[1014,1017] .[1017,1018] name[1018,1022] ([1022,1023] string[1023,1026|1024,1025]="," )[1026,1027] )[1027,1028] ;[1028,1029] end=1030
```

## parses: tree

```
Program[0,1030] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ExpressionStatement[14,174]
    expression: CallExpression[14,173]
      callee: FunctionExpression[15,170]
        body: BlockStatement[27,170]
          body[0]: VariableDeclaration[30,58] kind="var"
            declarations: VariableDeclarator[34,57]
              id: Identifier[34,40] name="styled"
              init: CallExpression[43,57]
                callee: Identifier[43,47] name="make"
                arguments: Literal[48,56] value="styled" raw="\"styled\""
          body[1]: ExpressionStatement[60,80]
            expression: AssignmentExpression[60,79] operator="="
              left: MemberExpression[60,72]
                object: Identifier[60,66] name="styled"
                property: Identifier[67,72] name="ready"
              right: Literal[75,79] value=true raw="true"
          body[2]: VariableDeclaration[82,107] kind="var"
            declarations: VariableDeclarator[86,106]
              id: Identifier[86,97] name="styledAlias"
              init: Identifier[100,106] name="styled"
          body[3]: ExpressionStatement[109,168]
            expression: CallExpression[109,167]
              callee: MemberExpression[109,117]
                object: Identifier[109,112] name="log"
                property: Identifier[113,117] name="push"
              arguments[0]: MemberExpression[118,134]
                object: Identifier[118,129] name="styledAlias"
                property: Identifier[130,134] name="name"
              arguments[1]: MemberExpression[136,153]
                object: Identifier[136,147] name="styledAlias"
                property: Identifier[148,153] name="ready"
              arguments[2]: MemberExpression[155,166]
                object: Identifier[155,161] name="styled"
                property: Identifier[162,166] name="name"
  body[2]: ExpressionStatement[175,319]
    expression: CallExpression[175,318]
      callee: FunctionExpression[176,315]
        body: BlockStatement[188,315]
          body[0]: FunctionDeclaration[191,209]
            id: Identifier[200,204] name="base"
            body: BlockStatement[207,209]
          body[1]: ExpressionStatement[211,234]
            expression: AssignmentExpression[211,233] operator="="
              left: MemberExpression[211,220]
                object: Identifier[211,215] name="base"
                property: Identifier[216,220] name="kind"
              right: Literal[223,233] value="function" raw="\"function\""
          body[2]: VariableDeclaration[236,257] kind="var"
            declarations: VariableDeclarator[240,256]
              id: Identifier[240,249] name="baseAlias"
              init: Identifier[252,256] name="base"
          body[3]: ExpressionStatement[259,313]
            expression: CallExpression[259,312]
              callee: MemberExpression[259,267]
                object: Identifier[259,262] name="log"
                property: Identifier[263,267] name="push"
              arguments[0]: MemberExpression[268,282]
                object: Identifier[268,277] name="baseAlias"
                property: Identifier[278,282] name="kind"
              arguments[1]: UnaryExpression[284,300] prefix operator="typeof"
                argument: Identifier[291,300] name="baseAlias"
              arguments[2]: MemberExpression[302,311]
                object: Identifier[302,306] name="base"
                property: Identifier[307,311] name="kind"
  body[3]: ExpressionStatement[320,445]
    expression: CallExpression[320,444]
      callee: FunctionExpression[321,428]
        params: Identifier[331,336] name="param"
        body: BlockStatement[338,428]
          body[0]: VariableDeclaration[341,364] kind="var"
            declarations: VariableDeclarator[345,363]
              id: Identifier[345,355] name="paramAlias"
              init: Identifier[358,363] name="param"
          body[1]: ExpressionStatement[366,426]
            expression: CallExpression[366,425]
              callee: MemberExpression[366,374]
                object: Identifier[366,369] name="log"
                property: Identifier[370,374] name="push"
              arguments[0]: MemberExpression[375,390]
                object: Identifier[375,385] name="paramAlias"
                property: Identifier[386,390] name="name"
              arguments[1]: BinaryExpression[392,412] operator="==="
                left: Identifier[392,402] name="paramAlias"
                right: Identifier[407,412] name="param"
              arguments[2]: MemberExpression[414,424]
                object: Identifier[414,419] name="param"
                property: Identifier[420,424] name="name"
      arguments: CallExpression[430,443]
        callee: Identifier[430,434] name="make"
        arguments: Literal[435,442] value="param" raw="\"param\""
  body[4]: ExpressionStatement[446,569]
    expression: CallExpression[446,568]
      callee: FunctionExpression[447,565]
        body: BlockStatement[459,565]
          body[0]: ExpressionStatement[462,485]
            expression: CallExpression[462,484]
              callee: MemberExpression[462,470]
                object: Identifier[462,465] name="log"
                property: Identifier[466,470] name="push"
              arguments: UnaryExpression[471,483] prefix operator="typeof"
                argument: Identifier[478,483] name="early"
          body[1]: VariableDeclaration[487,505] kind="var"
            declarations: VariableDeclarator[491,504]
              id: Identifier[491,496] name="early"
              init: Identifier[499,504] name="later"
          body[2]: VariableDeclaration[507,533] kind="var"
            declarations: VariableDeclarator[511,532]
              id: Identifier[511,516] name="later"
              init: CallExpression[519,532]
                callee: Identifier[519,523] name="make"
                arguments: Literal[524,531] value="later" raw="\"later\""
          body[3]: ExpressionStatement[535,563]
            expression: CallExpression[535,562]
              callee: MemberExpression[535,543]
                object: Identifier[535,538] name="log"
                property: Identifier[539,543] name="push"
              arguments[0]: Identifier[544,549] name="early"
              arguments[1]: MemberExpression[551,561]
                object: Identifier[551,556] name="later"
                property: Identifier[557,561] name="name"
  body[5]: ExpressionStatement[570,772]
    expression: CallExpression[570,771]
      callee: FunctionExpression[571,768]
        body: BlockStatement[583,768]
          body[0]: VariableDeclaration[586,615] kind="var"
            declarations: VariableDeclarator[590,614]
              id: Identifier[590,596] name="target"
              init: CallExpression[599,614]
                callee: Identifier[599,603] name="make"
                arguments: Literal[604,613] value="hoisted" raw="\"hoisted\""
          body[1]: ExpressionStatement[617,633]
            expression: AssignmentExpression[617,632] operator="="
              left: MemberExpression[617,628]
                object: Identifier[617,623] name="target"
                property: Identifier[624,628] name="seen"
              right: Literal[631,632] value=1 raw="1"
          body[2]: FunctionDeclaration[635,684]
            id: Identifier[644,654] name="readsFirst"
            body: BlockStatement[657,684]
              body: ReturnStatement[661,681]
                argument: UnaryExpression[668,680] prefix operator="typeof"
                  argument: Identifier[675,680] name="alias"
          body[3]: ExpressionStatement[686,709]
            expression: CallExpression[686,708]
              callee: MemberExpression[686,694]
                object: Identifier[686,689] name="log"
                property: Identifier[690,694] name="push"
              arguments: CallExpression[695,707]
                callee: Identifier[695,705] name="readsFirst"
          body[4]: VariableDeclaration[711,730] kind="var"
            declarations: VariableDeclarator[715,729]
              id: Identifier[715,720] name="alias"
              init: Identifier[723,729] name="target"
          body[5]: ExpressionStatement[732,766]
            expression: CallExpression[732,765]
              callee: MemberExpression[732,740]
                object: Identifier[732,735] name="log"
                property: Identifier[736,740] name="push"
              arguments[0]: MemberExpression[741,751]
                object: Identifier[741,746] name="alias"
                property: Identifier[747,751] name="name"
              arguments[1]: MemberExpression[753,764]
                object: Identifier[753,759] name="target"
                property: Identifier[760,764] name="seen"
  body[6]: ExpressionStatement[773,953]
    expression: CallExpression[773,952]
      callee: FunctionExpression[774,949]
        body: BlockStatement[786,949]
          body[0]: VariableDeclaration[789,816] kind="var"
            declarations: VariableDeclarator[793,815]
              id: Identifier[793,799] name="target"
              init: CallExpression[802,815]
                callee: Identifier[802,806] name="make"
                arguments: Literal[807,814] value="block" raw="\"block\""
          body[1]: ExpressionStatement[818,834]
            expression: AssignmentExpression[818,833] operator="="
              left: MemberExpression[818,829]
                object: Identifier[818,824] name="target"
                property: Identifier[825,829] name="seen"
              right: Literal[832,833] value=1 raw="1"
          body[2]: VariableDeclaration[836,855] kind="var"
            declarations: VariableDeclarator[840,854]
              id: Identifier[840,845] name="alias"
              init: Identifier[848,854] name="target"
          body[3]: BlockStatement[857,911]
            body[0]: VariableDeclaration[861,876] kind="let"
              declarations: VariableDeclarator[865,875]
                id: Identifier[865,871] name="target"
                init: Literal[874,875] value=2 raw="2"
            body[1]: ExpressionStatement[879,908]
              expression: CallExpression[879,907]
                callee: MemberExpression[879,887]
                  object: Identifier[879,882] name="log"
                  property: Identifier[883,887] name="push"
                arguments[0]: MemberExpression[888,898]
                  object: Identifier[888,893] name="alias"
                  property: Identifier[894,898] name="name"
                arguments[1]: Identifier[900,906] name="target"
          body[4]: ExpressionStatement[913,947]
            expression: CallExpression[913,946]
              callee: MemberExpression[913,921]
                object: Identifier[913,916] name="log"
                property: Identifier[917,921] name="push"
              arguments[0]: MemberExpression[922,933]
                object: Identifier[922,928] name="target"
                property: Identifier[929,933] name="seen"
              arguments[1]: MemberExpression[935,945]
                object: Identifier[935,940] name="alias"
                property: Identifier[941,945] name="seen"
  body[7]: FunctionDeclaration[954,1001]
    id: Identifier[963,967] name="make"
    params: Identifier[968,972] name="name"
    body: BlockStatement[974,1001]
      body: ReturnStatement[977,999]
        argument: ObjectExpression[984,998]
          properties: Property[986,996] kind="init"
            key: Identifier[986,990] name="name"
            value: Identifier[992,996] name="name"
  body[8]: ExpressionStatement[1002,1029]
    expression: CallExpression[1002,1028]
      callee: MemberExpression[1002,1013]
        object: Identifier[1002,1009] name="console"
        property: Identifier[1010,1013] name="log"
      arguments: CallExpression[1014,1027]
        callee: MemberExpression[1014,1022]
          object: Identifier[1014,1017] name="log"
          property: Identifier[1018,1022] name="join"
        arguments: Literal[1023,1026] value="," raw="\",\""
```

## prints {"mode":"minify"}: code

```
var log=[];(function(){var styled=make("styled");styled.ready=true;var styledAlias=styled;log.push(styledAlias.name,styledAlias.ready,styled.name)})();(function(){function base(){}base.kind="function";var baseAlias=base;log.push(baseAlias.kind,typeof baseAlias,base.kind)})();(function(param){var paramAlias=param;log.push(paramAlias.name,paramAlias===param,param.name)})(make("param"));(function(){log.push(typeof early);var early=later;var later=make("later");log.push(early,later.name)})();(function(){var target=make("hoisted");target.seen=1;function readsFirst(){return typeof alias}log.push(readsFirst());var alias=target;log.push(alias.name,target.seen)})();(function(){var target=make("block");target.seen=1;var alias=target;{let target=2;log.push(alias.name,target)}log.push(target.seen,alias.seen)})();function make(name){return{name:name}}console.log(log.join(","));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];!function(){var styled=make("styled");styled.ready=!0,log.push(styled.name,styled.ready,styled.name)}(),function(){function base(){}base.kind="function",log.push(base.kind,typeof base,base.kind)}(),function(param){log.push(param.name,param===param,param.name)}(make("param")),function(){log.push(typeof early);var early=later,later=make("later");log.push(early,later.name)}(),function(){var target=make("hoisted");target.seen=1,log.push(typeof alias);var alias=target;log.push(alias.name,target.seen)}(),function(){var target=make("block");target.seen=1;var alias=target;log.push(alias.name,2),log.push(target.seen,alias.seen)}();function make(name){return{name:name}}console.log(log.join(","));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];!function(){var styled=make(`styled`);styled.ready=!0,log.push(styled.name,styled.ready,styled.name)}(),function(){function base(){}base.kind=`function`,log.push(base.kind,typeof base,base.kind)}(),function(param){log.push(param.name,param===param,param.name)}(make(`param`)),function(){log.push(typeof early);var early=later,later=make(`later`);log.push(early,later.name)}(),function(){var target=make(`hoisted`);target.seen=1,log.push(typeof alias);var alias=target;log.push(alias.name,target.seen)}(),function(){var target=make(`block`);target.seen=1;var alias=target;log.push(alias.name,2),log.push(target.seen,alias.seen)}();function make(name){return{name}}console.log(log.join(`,`));
```
