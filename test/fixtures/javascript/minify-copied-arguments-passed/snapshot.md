## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,34] ,[34,35] name[36,42] ,[42,43] name[44,50] )[50,51] {[52,53] name[55,58] .[58,59] name[59,63] ([63,64] [[64,65] name[65,70] ,[70,71] name[72,78] ][78,79] .[79,80] name[80,86] ([86,87] name[87,93] )[93,94] .[94,95] name[95,99] ([99,100] )[100,101] )[101,102] ;[102,103] }[104,105] function[106,114] name[115,119] ([119,120] name[120,126] )[126,127] {[128,129] for[131,134] ([135,136] var[139,142] name[143,149] =[150,151] name[152,161] .[161,162] name[162,168] ,[168,169] name[170,176] =[177,178] name[179,184] ([184,185] name[185,191] </>/<=/>=[192,193] num[194,195] ?[196,197] name[198,204] +/-[205,206] num[207,208] :[209,210] num[211,212] )[212,213] ,[213,214] name[215,216] =[217,218] num[219,220] ;[220,221] name[224,225] </>/<=/>=[226,227] name[228,234] ;[234,235] name[238,239] ++/--[239,241] )[243,244] name[247,253] [[253,254] name[254,255] +/-[256,257] num[258,259] ][259,260] =[261,262] name[263,272] [[272,273] name[273,274] ][274,275] ;[275,276] name[278,283] ([283,284] string[284,290|285,289]="warn" ,[290,291] name[292,298] ,[298,299] name[300,306] )[306,307] ;[307,308] }[309,310] function[311,319] name[320,326] ([326,327] name[327,333] )[333,334] {[335,336] var[338,341] name[342,348] =[349,350] [[351,352] ...[352,355] name[355,364] ][364,365] .[365,366] name[366,371] ([371,372] num[372,373] )[373,374] ;[374,375] name[377,382] ([382,383] string[383,391|384,390]="copied" ,[391,392] name[393,399] ,[399,400] name[401,407] )[407,408] ;[408,409] }[410,411] function[412,420] name[421,424] ([424,425] )[425,426] {[427,428] var[430,433] name[434,440] =[441,442] [[443,444] ...[444,447] name[447,456] ][456,457] ;[457,458] name[460,465] ([465,466] string[466,471|467,470]="all" ,[471,472] name[473,479] .[479,480] name[480,486] ,[486,487] name[488,494] )[494,495] ;[495,496] }[497,498] function[499,507] name[508,511] ([511,512] name[512,518] )[518,519] {[520,521] var[523,526] name[527,533] =[534,535] [[536,537] ...[537,540] name[540,549] ][549,550] ;[550,551] name[553,558] ([558,559] string[559,564|560,563]="set" ,[564,565] ([566,567] name[567,573] =[574,575] string[576,585|577,584]="changed" )[585,586] ,[586,587] name[588,594] )[594,595] ;[595,596] }[597,598] function[599,607] name[608,611] ([611,612] name[612,621] )[621,622] {[623,624] var[626,629] name[630,636] =[637,638] [[639,640] ...[640,643] name[643,652] ][652,653] .[653,654] name[654,659] ([659,660] num[660,661] )[661,662] ;[662,663] name[665,670] ([670,671] string[671,676|672,675]="own" ,[676,677] num[678,679] ,[679,680] name[681,687] )[687,688] ;[688,689] }[690,691] name[692,696] ([696,697] string[697,700|698,699]="a" ,[700,701] num[702,703] ,[703,704] num[705,706] )[706,707] ;[707,708] name[709,715] ([715,716] string[716,719|717,718]="b" ,[719,720] num[721,722] ,[722,723] num[724,725] )[725,726] ;[726,727] name[728,731] ([731,732] num[732,733] ,[733,734] num[735,736] )[736,737] ;[737,738] name[739,742] ([742,743] string[743,746|744,745]="c" ,[746,747] num[748,749] )[749,750] ;[750,751] name[752,755] ([755,756] [[756,757] num[757,758] ,[758,759] num[760,761] ][761,762] )[762,763] ;[763,764] name[765,769] ([769,770] string[770,773|771,772]="d" )[773,774] ;[774,775] name[776,782] ([782,783] string[783,786|784,785]="e" )[786,787] ;[787,788] name[789,792] ([792,793] )[793,794] ;[794,795] name[796,799] ([799,800] )[800,801] ;[801,802] name[803,806] ([806,807] [[807,808] ][808,809] )[809,810] ;[810,811] name[812,819] .[819,820] name[820,823] ([823,824] name[824,827] .[827,828] name[828,832] ([832,833] string[833,836|834,835]="|" )[836,837] )[837,838] ;[838,839] end=840
```

## parses: tree

```
Program[0,840] sourceType="script"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,105]
    id: Identifier[23,28] name="print"
    params[0]: Identifier[29,34] name="level"
    params[1]: Identifier[36,42] name="format"
    params[2]: Identifier[44,50] name="values"
    body: BlockStatement[52,105]
      body: ExpressionStatement[55,103]
        expression: CallExpression[55,102]
          callee: MemberExpression[55,63]
            object: Identifier[55,58] name="log"
            property: Identifier[59,63] name="push"
          arguments: CallExpression[64,101]
            callee: MemberExpression[64,99]
              object: CallExpression[64,94]
                callee: MemberExpression[64,86]
                  object: ArrayExpression[64,79]
                    elements[0]: Identifier[65,70] name="level"
                    elements[1]: Identifier[72,78] name="format"
                  property: Identifier[80,86] name="concat"
                arguments: Identifier[87,93] name="values"
              property: Identifier[95,99] name="join"
  body[2]: FunctionDeclaration[106,310]
    id: Identifier[115,119] name="warn"
    params: Identifier[120,126] name="format"
    body: BlockStatement[128,310]
      body[0]: ForStatement[131,276]
        init: VariableDeclaration[139,220] kind="var"
          declarations[0]: VariableDeclarator[143,168]
            id: Identifier[143,149] name="length"
            init: MemberExpression[152,168]
              object: Identifier[152,161] name="arguments"
              property: Identifier[162,168] name="length"
          declarations[1]: VariableDeclarator[170,213]
            id: Identifier[170,176] name="values"
            init: CallExpression[179,213]
              callee: Identifier[179,184] name="Array"
              arguments: ConditionalExpression[185,212]
                test: BinaryExpression[185,195] operator=">"
                  left: Identifier[185,191] name="length"
                  right: Literal[194,195] value=1 raw="1"
                consequent: BinaryExpression[198,208] operator="-"
                  left: Identifier[198,204] name="length"
                  right: Literal[207,208] value=1 raw="1"
                alternate: Literal[211,212] value=0 raw="0"
          declarations[2]: VariableDeclarator[215,220]
            id: Identifier[215,216] name="i"
            init: Literal[219,220] value=1 raw="1"
        test: BinaryExpression[224,234] operator="<"
          left: Identifier[224,225] name="i"
          right: Identifier[228,234] name="length"
        update: UpdateExpression[238,241] operator="++"
          argument: Identifier[238,239] name="i"
        body: ExpressionStatement[247,276]
          expression: AssignmentExpression[247,275] operator="="
            left: MemberExpression[247,260] computed
              object: Identifier[247,253] name="values"
              property: BinaryExpression[254,259] operator="-"
                left: Identifier[254,255] name="i"
                right: Literal[258,259] value=1 raw="1"
            right: MemberExpression[263,275] computed
              object: Identifier[263,272] name="arguments"
              property: Identifier[273,274] name="i"
      body[1]: ExpressionStatement[278,308]
        expression: CallExpression[278,307]
          callee: Identifier[278,283] name="print"
          arguments[0]: Literal[284,290] value="warn" raw="\"warn\""
          arguments[1]: Identifier[292,298] name="format"
          arguments[2]: Identifier[300,306] name="values"
  body[3]: FunctionDeclaration[311,411]
    id: Identifier[320,326] name="copied"
    params: Identifier[327,333] name="format"
    body: BlockStatement[335,411]
      body[0]: VariableDeclaration[338,375] kind="var"
        declarations: VariableDeclarator[342,374]
          id: Identifier[342,348] name="values"
          init: CallExpression[351,374]
            callee: MemberExpression[351,371]
              object: ArrayExpression[351,365]
                elements: SpreadElement[352,364]
                  argument: Identifier[355,364] name="arguments"
              property: Identifier[366,371] name="slice"
            arguments: Literal[372,373] value=1 raw="1"
      body[1]: ExpressionStatement[377,409]
        expression: CallExpression[377,408]
          callee: Identifier[377,382] name="print"
          arguments[0]: Literal[383,391] value="copied" raw="\"copied\""
          arguments[1]: Identifier[393,399] name="format"
          arguments[2]: Identifier[401,407] name="values"
  body[4]: FunctionDeclaration[412,498]
    id: Identifier[421,424] name="all"
    body: BlockStatement[427,498]
      body[0]: VariableDeclaration[430,458] kind="var"
        declarations: VariableDeclarator[434,457]
          id: Identifier[434,440] name="values"
          init: ArrayExpression[443,457]
            elements: SpreadElement[444,456]
              argument: Identifier[447,456] name="arguments"
      body[1]: ExpressionStatement[460,496]
        expression: CallExpression[460,495]
          callee: Identifier[460,465] name="print"
          arguments[0]: Literal[466,471] value="all" raw="\"all\""
          arguments[1]: MemberExpression[473,486]
            object: Identifier[473,479] name="values"
            property: Identifier[480,486] name="length"
          arguments[2]: Identifier[488,494] name="values"
  body[5]: FunctionDeclaration[499,598]
    id: Identifier[508,511] name="set"
    params: Identifier[512,518] name="format"
    body: BlockStatement[520,598]
      body[0]: VariableDeclaration[523,551] kind="var"
        declarations: VariableDeclarator[527,550]
          id: Identifier[527,533] name="values"
          init: ArrayExpression[536,550]
            elements: SpreadElement[537,549]
              argument: Identifier[540,549] name="arguments"
      body[1]: ExpressionStatement[553,596]
        expression: CallExpression[553,595]
          callee: Identifier[553,558] name="print"
          arguments[0]: Literal[559,564] value="set" raw="\"set\""
          arguments[1]: AssignmentExpression[567,585] operator="="
            left: Identifier[567,573] name="format"
            right: Literal[576,585] value="changed" raw="\"changed\""
          arguments[2]: Identifier[588,594] name="values"
  body[6]: FunctionDeclaration[599,691]
    id: Identifier[608,611] name="own"
    params: Identifier[612,621] name="arguments"
    body: BlockStatement[623,691]
      body[0]: VariableDeclaration[626,663] kind="var"
        declarations: VariableDeclarator[630,662]
          id: Identifier[630,636] name="values"
          init: CallExpression[639,662]
            callee: MemberExpression[639,659]
              object: ArrayExpression[639,653]
                elements: SpreadElement[640,652]
                  argument: Identifier[643,652] name="arguments"
              property: Identifier[654,659] name="slice"
            arguments: Literal[660,661] value=1 raw="1"
      body[1]: ExpressionStatement[665,689]
        expression: CallExpression[665,688]
          callee: Identifier[665,670] name="print"
          arguments[0]: Literal[671,676] value="own" raw="\"own\""
          arguments[1]: Literal[678,679] value=0 raw="0"
          arguments[2]: Identifier[681,687] name="values"
  body[7]: ExpressionStatement[692,708]
    expression: CallExpression[692,707]
      callee: Identifier[692,696] name="warn"
      arguments[0]: Literal[697,700] value="a" raw="\"a\""
      arguments[1]: Literal[702,703] value=1 raw="1"
      arguments[2]: Literal[705,706] value=2 raw="2"
  body[8]: ExpressionStatement[709,727]
    expression: CallExpression[709,726]
      callee: Identifier[709,715] name="copied"
      arguments[0]: Literal[716,719] value="b" raw="\"b\""
      arguments[1]: Literal[721,722] value=3 raw="3"
      arguments[2]: Literal[724,725] value=4 raw="4"
  body[9]: ExpressionStatement[728,738]
    expression: CallExpression[728,737]
      callee: Identifier[728,731] name="all"
      arguments[0]: Literal[732,733] value=5 raw="5"
      arguments[1]: Literal[735,736] value=6 raw="6"
  body[10]: ExpressionStatement[739,751]
    expression: CallExpression[739,750]
      callee: Identifier[739,742] name="set"
      arguments[0]: Literal[743,746] value="c" raw="\"c\""
      arguments[1]: Literal[748,749] value=7 raw="7"
  body[11]: ExpressionStatement[752,764]
    expression: CallExpression[752,763]
      callee: Identifier[752,755] name="own"
      arguments: ArrayExpression[756,762]
        elements[0]: Literal[757,758] value=8 raw="8"
        elements[1]: Literal[760,761] value=9 raw="9"
  body[12]: ExpressionStatement[765,775]
    expression: CallExpression[765,774]
      callee: Identifier[765,769] name="warn"
      arguments: Literal[770,773] value="d" raw="\"d\""
  body[13]: ExpressionStatement[776,788]
    expression: CallExpression[776,787]
      callee: Identifier[776,782] name="copied"
      arguments: Literal[783,786] value="e" raw="\"e\""
  body[14]: ExpressionStatement[789,795]
    expression: CallExpression[789,794]
      callee: Identifier[789,792] name="all"
  body[15]: ExpressionStatement[796,802]
    expression: CallExpression[796,801]
      callee: Identifier[796,799] name="set"
  body[16]: ExpressionStatement[803,811]
    expression: CallExpression[803,810]
      callee: Identifier[803,806] name="own"
      arguments: ArrayExpression[807,809]
  body[17]: ExpressionStatement[812,839]
    expression: CallExpression[812,838]
      callee: MemberExpression[812,823]
        object: Identifier[812,819] name="console"
        property: Identifier[820,823] name="log"
      arguments: CallExpression[824,837]
        callee: MemberExpression[824,832]
          object: Identifier[824,827] name="log"
          property: Identifier[828,832] name="join"
        arguments: Literal[833,836] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (26:13)
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
var log=[];function print(level,format,values){log.push([level,format].concat(values).join())}function warn(format){print(`warn`,format,[...arguments].slice(1))}function copied(format){print(`copied`,format,[...arguments].slice(1))}function all(){var values=[...arguments];print(`all`,values.length,values)}function set(format){var values=[...arguments];print(`set`,format=`changed`,values)}function own(arguments){var values=[...arguments].slice(1);print(`own`,0,values)}warn(`a`,1,2),copied(`b`,3,4),all(5,6),set(`c`,7),own([8,9]),warn(`d`),copied(`e`),all(),set(),own([]),console.log(log.join(`|`));
```

## prints {"mode":"minify","ecma":2020,"compress":{"toplevel":true},"mangle":true,"sourceType":"script"}: code

```
var log=[];function print(n,r,t){log.push([n,r].concat(t).join())}function warn(n){print(`warn`,n,[...arguments].slice(1))}function copied(n){print(`copied`,n,[...arguments].slice(1))}function all(){var n=[...arguments];print(`all`,n.length,n)}function set(n){var r=[...arguments];print(`set`,n=`changed`,r)}function own(arguments){print(`own`,0,[...arguments].slice(1))}warn(`a`,1,2),copied(`b`,3,4),all(5,6),set(`c`,7),own([8,9]),warn(`d`),copied(`e`),all(),set(),own([]),console.log(log.join(`|`));
```

## prints {"mode":"minify","ecma":2020,"compress":{"pristineGlobals":false},"mangle":false,"sourceType":"script"}: code

```
var log=[];function print(level,format,values){log.push([level,format].concat(values).join())}function warn(format){for(var length=arguments.length,values=Array(length>1?length-1:0),i=1;i<length;i++)values[i-1]=arguments[i];print(`warn`,format,values)}function copied(format){var values=[...arguments].slice(1);print(`copied`,format,values)}function all(){var values=[...arguments];print(`all`,values.length,values)}function set(format){var values=[...arguments];print(`set`,format=`changed`,values)}function own(arguments){var values=[...arguments].slice(1);print(`own`,0,values)}warn(`a`,1,2),copied(`b`,3,4),all(5,6),set(`c`,7),own([8,9]),warn(`d`),copied(`e`),all(),set(),own([]),console.log(log.join(`|`));
```
