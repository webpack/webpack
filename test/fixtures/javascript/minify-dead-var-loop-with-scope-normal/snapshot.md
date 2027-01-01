## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] var[40,43] name[44,50] =[51,52] [[53,54] ][54,55] ;[55,56] for[61,64] ([65,66] var[66,69] name[70,75] =[76,77] num[78,79] ;[79,80] name[81,86] </>/<=/>=[87,88] name[89,98] .[98,99] name[99,105] ;[105,106] name[107,112] ++/--[112,114] )[114,115] {[116,117] var[126,129] name[130,135] =[136,137] name[138,147] [[147,148] name[148,153] ][153,154] ;[154,155] name[164,170] .[170,171] name[171,175] ([175,176] typeof[176,182] name[183,188] ==/!=/===/!==[189,192] string[193,201|194,200]="object" ?[202,203] name[204,208] .[208,209] name[209,218] ([218,219] name[219,224] )[224,225] :[226,227] name[228,234] ([234,235] name[235,240] )[240,241] )[241,242] ;[242,243] }[248,249] name[254,259] .[259,260] name[260,264] ([264,265] name[265,271] .[271,272] name[272,276] ([276,277] string[277,280|278,279]="|" )[280,281] )[281,282] ;[282,283] }[284,285] function[286,294] name[295,301] ([301,302] )[302,303] {[304,305] name[310,315] .[315,316] name[316,320] ([320,321] string[321,329|322,328]="header" )[329,330] ;[330,331] return[336,342] [[343,344] num[344,345] ,[345,346] num[347,348] ][348,349] ;[349,350] }[351,352] var[353,356] name[357,362] =[363,364] {[365,366] }[366,367] ;[367,368] name[369,375] .[375,376] name[376,390] ([390,391] name[391,396] ,[396,397] string[398,402|399,401]="se" ,[402,403] {[404,405] name[410,422] :[422,423] true[424,428] ,[428,429] name[434,437] :[437,438] function[439,447] ([448,449] )[449,450] {[451,452] name[453,458] .[458,459] name[459,463] ([463,464] string[464,475|465,474]="scope:get" )[475,476] ;[476,477] return[478,484] string[485,492|486,491]="scope" ;[492,493] }[494,495] ,[495,496] name[501,504] :[504,505] function[506,514] ([515,516] name[516,521] )[521,522] {[523,524] name[525,530] .[530,531] name[531,535] ([535,536] string[536,548|537,547]="scope:set:" +/-[549,550] name[551,555] .[555,556] name[556,565] ([565,566] name[566,571] )[571,572] )[572,573] ;[573,574] }[575,576] }[577,578] )[578,579] ;[579,580] function[581,589] name[590,591] ([591,592] name[592,597] )[597,598] {[598,599] with[599,603] ([603,604] name[604,609] )[609,610] {[610,611] for[611,614] ([614,615] var[615,618] name[619,621] =[621,622] name[622,628] ([628,629] )[629,630] ;[630,631] false[631,636] ;[636,637] )[637,638] {[638,639] var[639,642] name[643,644] =[644,645] num[645,646] }[646,647] }[647,648] return[648,654] [[654,655] name[655,656] ,[656,657] name[657,659] ][659,660] }[660,661] var[662,665] name[666,679] ;[679,680] try[681,684] {[685,686] name[687,693] ([693,694] name[694,698] .[698,699] name[699,708] ([708,709] name[709,710] ([710,711] name[711,716] )[716,717] )[717,718] )[718,719] ;[719,720] }[721,722] catch[723,728] ([729,730] name[730,735] )[735,736] {[737,738] name[743,756] =[757,758] name[759,764] .[764,765] name[765,769] +/-[770,771] string[772,775|773,774]=":" +/-[776,777] name[778,783] .[783,784] name[784,791] ;[791,792] }[793,794] var[795,798] name[799,810] =[811,812] {[813,814] name[815,820] :[820,821] name[822,827] }[828,829] ;[829,830] if[831,833] ([834,835] name[835,848] ==/!=/===/!==[849,852] name[853,862] )[862,863] name[864,875] .[875,876] name[876,881] =[882,883] name[884,897] ;[897,898] name[899,906] .[906,907] name[907,910] ([910,911] name[911,915] .[915,916] name[916,925] ([925,926] name[926,937] )[937,938] )[938,939] ;[939,940] end=941
```

## parses: tree

```
Program[0,941] sourceType="script"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,285]
    id: Identifier[25,31] name="record"
    body: BlockStatement[34,285]
      body[0]: VariableDeclaration[40,56] kind="var"
        declarations: VariableDeclarator[44,55]
          id: Identifier[44,50] name="values"
          init: ArrayExpression[53,55]
      body[1]: ForStatement[61,249]
        init: VariableDeclaration[66,79] kind="var"
          declarations: VariableDeclarator[70,79]
            id: Identifier[70,75] name="index"
            init: Literal[78,79] value=0 raw="0"
        test: BinaryExpression[81,105] operator="<"
          left: Identifier[81,86] name="index"
          right: MemberExpression[89,105]
            object: Identifier[89,98] name="arguments"
            property: Identifier[99,105] name="length"
        update: UpdateExpression[107,114] operator="++"
          argument: Identifier[107,112] name="index"
        body: BlockStatement[116,249]
          body[0]: VariableDeclaration[126,155] kind="var"
            declarations: VariableDeclarator[130,154]
              id: Identifier[130,135] name="value"
              init: MemberExpression[138,154] computed
                object: Identifier[138,147] name="arguments"
                property: Identifier[148,153] name="index"
          body[1]: ExpressionStatement[164,243]
            expression: CallExpression[164,242]
              callee: MemberExpression[164,175]
                object: Identifier[164,170] name="values"
                property: Identifier[171,175] name="push"
              arguments: ConditionalExpression[176,241]
                test: BinaryExpression[176,201] operator="==="
                  left: UnaryExpression[176,188] prefix operator="typeof"
                    argument: Identifier[183,188] name="value"
                  right: Literal[193,201] value="object" raw="\"object\""
                consequent: CallExpression[204,225]
                  callee: MemberExpression[204,218]
                    object: Identifier[204,208] name="JSON"
                    property: Identifier[209,218] name="stringify"
                  arguments: Identifier[219,224] name="value"
                alternate: CallExpression[228,241]
                  callee: Identifier[228,234] name="String"
                  arguments: Identifier[235,240] name="value"
      body[2]: ExpressionStatement[254,283]
        expression: CallExpression[254,282]
          callee: MemberExpression[254,264]
            object: Identifier[254,259] name="trace"
            property: Identifier[260,264] name="push"
          arguments: CallExpression[265,281]
            callee: MemberExpression[265,276]
              object: Identifier[265,271] name="values"
              property: Identifier[272,276] name="join"
            arguments: Literal[277,280] value="|" raw="\"|\""
  body[2]: FunctionDeclaration[286,352]
    id: Identifier[295,301] name="header"
    body: BlockStatement[304,352]
      body[0]: ExpressionStatement[310,331]
        expression: CallExpression[310,330]
          callee: MemberExpression[310,320]
            object: Identifier[310,315] name="trace"
            property: Identifier[316,320] name="push"
          arguments: Literal[321,329] value="header" raw="\"header\""
      body[1]: ReturnStatement[336,350]
        argument: ArrayExpression[343,349]
          elements[0]: Literal[344,345] value=1 raw="1"
          elements[1]: Literal[347,348] value=2 raw="2"
  body[3]: VariableDeclaration[353,368] kind="var"
    declarations: VariableDeclarator[357,367]
      id: Identifier[357,362] name="scope"
      init: ObjectExpression[365,367]
  body[4]: ExpressionStatement[369,580]
    expression: CallExpression[369,579]
      callee: MemberExpression[369,390]
        object: Identifier[369,375] name="Object"
        property: Identifier[376,390] name="defineProperty"
      arguments[0]: Identifier[391,396] name="scope"
      arguments[1]: Literal[398,402] value="se" raw="\"se\""
      arguments[2]: ObjectExpression[404,578]
        properties[0]: Property[410,428] kind="init"
          key: Identifier[410,422] name="configurable"
          value: Literal[424,428] value=true raw="true"
        properties[1]: Property[434,495] kind="init"
          key: Identifier[434,437] name="get"
          value: FunctionExpression[439,495]
            body: BlockStatement[451,495]
              body[0]: ExpressionStatement[453,477]
                expression: CallExpression[453,476]
                  callee: MemberExpression[453,463]
                    object: Identifier[453,458] name="trace"
                    property: Identifier[459,463] name="push"
                  arguments: Literal[464,475] value="scope:get" raw="\"scope:get\""
              body[1]: ReturnStatement[478,493]
                argument: Literal[485,492] value="scope" raw="\"scope\""
        properties[2]: Property[501,576] kind="init"
          key: Identifier[501,504] name="set"
          value: FunctionExpression[506,576]
            params: Identifier[516,521] name="value"
            body: BlockStatement[523,576]
              body: ExpressionStatement[525,574]
                expression: CallExpression[525,573]
                  callee: MemberExpression[525,535]
                    object: Identifier[525,530] name="trace"
                    property: Identifier[531,535] name="push"
                  arguments: BinaryExpression[536,572] operator="+"
                    left: Literal[536,548] value="scope:set:" raw="\"scope:set:\""
                    right: CallExpression[551,572]
                      callee: MemberExpression[551,565]
                        object: Identifier[551,555] name="JSON"
                        property: Identifier[556,565] name="stringify"
                      arguments: Identifier[566,571] name="value"
  body[5]: FunctionDeclaration[581,661]
    id: Identifier[590,591] name="f"
    params: Identifier[592,597] name="scope"
    body: BlockStatement[598,661]
      body[0]: WithStatement[599,648]
        object: Identifier[604,609] name="scope"
        body: BlockStatement[610,648]
          body: ForStatement[611,647]
            init: VariableDeclaration[615,630] kind="var"
              declarations: VariableDeclarator[619,630]
                id: Identifier[619,621] name="se"
                init: CallExpression[622,630]
                  callee: Identifier[622,628] name="header"
            test: Literal[631,636] value=false raw="false"
            body: BlockStatement[638,647]
              body: VariableDeclaration[639,646] kind="var"
                declarations: VariableDeclarator[643,646]
                  id: Identifier[643,644] name="a"
                  init: Literal[645,646] value=0 raw="0"
      body[1]: ReturnStatement[648,660]
        argument: ArrayExpression[654,660]
          elements[0]: Identifier[655,656] name="a"
          elements[1]: Identifier[657,659] name="se"
  body[6]: VariableDeclaration[662,680] kind="var"
    declarations: VariableDeclarator[666,679]
      id: Identifier[666,679] name="observedError"
  body[7]: TryStatement[681,794]
    block: BlockStatement[685,722]
      body: ExpressionStatement[687,720]
        expression: CallExpression[687,719]
          callee: Identifier[687,693] name="record"
          arguments: CallExpression[694,718]
            callee: MemberExpression[694,708]
              object: Identifier[694,698] name="JSON"
              property: Identifier[699,708] name="stringify"
            arguments: CallExpression[709,717]
              callee: Identifier[709,710] name="f"
              arguments: Identifier[711,716] name="scope"
    handler: CatchClause[723,794]
      param: Identifier[730,735] name="error"
      body: BlockStatement[737,794]
        body: ExpressionStatement[743,792]
          expression: AssignmentExpression[743,791] operator="="
            left: Identifier[743,756] name="observedError"
            right: BinaryExpression[759,791] operator="+"
              left: BinaryExpression[759,775] operator="+"
                left: MemberExpression[759,769]
                  object: Identifier[759,764] name="error"
                  property: Identifier[765,769] name="name"
                right: Literal[772,775] value=":" raw="\":\""
              right: MemberExpression[778,791]
                object: Identifier[778,783] name="error"
                property: Identifier[784,791] name="message"
  body[8]: VariableDeclaration[795,830] kind="var"
    declarations: VariableDeclarator[799,829]
      id: Identifier[799,810] name="observation"
      init: ObjectExpression[813,829]
        properties: Property[815,827] kind="init"
          key: Identifier[815,820] name="trace"
          value: Identifier[822,827] name="trace"
  body[9]: IfStatement[831,898]
    test: BinaryExpression[835,862] operator="!=="
      left: Identifier[835,848] name="observedError"
      right: Identifier[853,862] name="undefined"
    consequent: ExpressionStatement[864,898]
      expression: AssignmentExpression[864,897] operator="="
        left: MemberExpression[864,881]
          object: Identifier[864,875] name="observation"
          property: Identifier[876,881] name="error"
        right: Identifier[884,897] name="observedError"
  body[10]: ExpressionStatement[899,940]
    expression: CallExpression[899,939]
      callee: MemberExpression[899,910]
        object: Identifier[899,906] name="console"
        property: Identifier[907,910] name="log"
      arguments: CallExpression[911,938]
        callee: MemberExpression[911,925]
          object: Identifier[911,915] name="JSON"
          property: Identifier[916,925] name="stringify"
        arguments: Identifier[926,937] name="observation"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (20:18)
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var trace=[],observedError;function record(){for(var values=[],index=0;index<arguments.length;index++){var value=arguments[index];values.push("object"==typeof value?JSON.stringify(value):String(value))}trace.push(values.join("|"))}function header(){return trace.push("header"),[1,2]}var scope={};Object.defineProperty(scope,"se",{configurable:!0,get:function(){return trace.push("scope:get"),"scope"},set:function(value){trace.push("scope:set:"+JSON.stringify(value))}});function f(scope){with(scope)var se=header(),a;return[a,se]}try{record(JSON.stringify(f(scope)))}catch(error){observedError=error.name+":"+error.message}var observation={trace};if(observedError!==undefined)observation.error=observedError;console.log(JSON.stringify(observation));
```
